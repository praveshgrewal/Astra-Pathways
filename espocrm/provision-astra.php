<?php
/**
 * Idempotently provisions Astra Pathways CRM tabs, Astra Backend CRM role,
 * API user (`astra-backend-api`), and custom entity database tables inside EspoCRM.
 */

require '/var/www/html/bootstrap.php';

use Espo\Core\Application;
use Espo\Core\Utils\Config\ConfigWriter;

$app = new Application();
$app->setupSystemUser();
$container = $app->getContainer();

/** @var \Espo\ORM\EntityManager $em */
$em = $container->get('entityManager');
/** @var \Espo\Core\DataManager $dataManager */
$dataManager = $container->get('dataManager');
/** @var \Espo\Core\InjectableFactory $factory */
$factory = $container->get('injectableFactory');
/** @var \Espo\Core\Utils\Config $config */
$config = $container->get('config');

fwrite(STDERR, "info: [Astra] Rebuilding EspoCRM schema for custom Astra entities...\n");
$dataManager->rebuild();

// 1. Ensure Astra custom entities & Lead tab are ordered cleanly at front of tabList
$desiredTabs = [
    'Lead',
    'CStudent',
    'Contact',
    'CFormSubmission',
    'CEnrollment',
    'CAssignment',
    'CProgram',
    'CBlog',
    'CFaq',
    'CAnnouncement',
    'CTestimonial',
];

$currentTabs = $config->get('tabList') ?? [];
if (!is_array($currentTabs)) {
    $currentTabs = [];
}

$nextTabs = $desiredTabs;
foreach ($currentTabs as $tab) {
    if (is_string($tab) && !in_array($tab, $nextTabs, true)) {
        $nextTabs[] = $tab;
    }
}

/** @var ConfigWriter $configWriter */
$configWriter = $factory->create(ConfigWriter::class);
$configWriter->set('tabList', $nextTabs);

// Keep siteUrl synchronized with external Render URL if provided
$siteUrl = getenv('ESPOCRM_SITE_URL') ?: getenv('RENDER_EXTERNAL_URL') ?: '';
if ($siteUrl !== '') {
    $configWriter->set('siteUrl', rtrim($siteUrl, '/'));
}
$configWriter->save();

// 2. Create or update Role 'Astra Backend CRM' with full CRUD permissions
$managedScopes = [
    'Account',
    'Lead',
    'Contact',
    'CStudent',
    'CFormSubmission',
    'CProgram',
    'CEnrollment',
    'CAssignment',
    'CBlog',
    'CFaq',
    'CAnnouncement',
    'CTestimonial',
];

$roleData = [];
foreach ($managedScopes as $scope) {
    $roleData[$scope] = [
        'read' => 'all',
        'create' => 'yes',
        'edit' => 'all',
        'delete' => 'all',
        'stream' => 'all',
    ];
}

$roleRepo = $em->getRDBRepository('Role');
$role = $roleRepo->where(['name' => 'Astra Backend CRM'])->findOne();
if (!$role) {
    $role = $em->getNewEntity('Role');
    $role->set('name', 'Astra Backend CRM');
}
$role->set('data', (object) $roleData);
$em->saveEntity($role);
$roleId = $role->getId();
fwrite(STDERR, "info: [Astra] Ensured Role 'Astra Backend CRM' ({$roleId}).\n");

// 3. Create or update API User 'astra-backend-api' when ESPOCRM_BACKEND_API_KEY is supplied
$backendApiKey = trim((string) getenv('ESPOCRM_BACKEND_API_KEY'));
if ($backendApiKey !== '') {
    $userRepo = $em->getRDBRepository('User');
    $apiUser = $userRepo->where(['userName' => 'astra-backend-api'])->findOne();
    if (!$apiUser) {
        $apiUser = $em->getNewEntity('User');
        $apiUser->set('userName', 'astra-backend-api');
        $apiUser->set('type', 'api');
        $apiUser->set('lastName', 'Astra Pathways Backend');
    }
    $apiUser->set('isActive', true);
    $apiUser->set('authMethod', 'ApiKey');
    $apiUser->set('apiKey', $backendApiKey);
    $apiUser->set('rolesIds', [$roleId]);
    $em->saveEntity($apiUser);
    fwrite(STDERR, "info: [Astra] Synced API User 'astra-backend-api' ({$apiUser->getId()}).\n");
} else {
    fwrite(STDERR, "warning: [Astra] ESPOCRM_BACKEND_API_KEY not set; skipped automatic API user key creation.\n");
}

$dataManager->clearCache();
fwrite(STDERR, "info: [Astra] Provisioning complete.\n");
