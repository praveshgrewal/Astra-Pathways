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
    'CEnrollment',
    'CAssignment',
    'CFormSubmission',
    'CProgram',
    'Contact',
    'CBlog',
    'CFaq',
    'CAnnouncement',
    'CTestimonial',
];

/** @var ConfigWriter $configWriter */
$configWriter = $factory->create(ConfigWriter::class);
$configWriter->set('tabList', $desiredTabs);
$configWriter->set('applicationName', 'Astra Pathways CRM');
$configWriter->set('useCache', true);

// Keep siteUrl synchronized with external Render URL if provided
$siteUrl = getenv('ESPOCRM_SITE_URL') ?: getenv('RENDER_EXTERNAL_URL') ?: '';
if ($siteUrl !== '') {
    $configWriter->set('siteUrl', rtrim($siteUrl, '/'));
}
$configWriter->save();

// 1b. Apply compact Astra Overview 4-widget dashboard with columns to admin user
$adminUsername = trim((string) (getenv('ESPOCRM_ADMIN_USERNAME') ?: 'astrapathway'));
$adminUser = $em->getRDBRepository('User')->where(['userName' => $adminUsername])->findOne();
if ($adminUser) {
    $prefs = $em->getEntityById('Preferences', $adminUser->getId());
    if ($prefs) {
        $existingDash = $prefs->get('dashboardLayout');
        $firstTabName = is_array($existingDash) && isset($existingDash[0]->name) ? $existingDash[0]->name : null;
        $firstHeight = is_array($existingDash) && isset($existingDash[0]->layout[0]->height)
            ? (int) $existingDash[0]->layout[0]->height
            : null;
        if (!$existingDash || $firstTabName === 'My Espo' || ($firstTabName === 'Astra Overview' && $firstHeight === 4)) {
            $prefs->set('dashboardLayout', [
                (object) [
                    'name' => 'Astra Overview',
                    'layout' => [
                        (object) ['id' => 'astra-leads', 'name' => 'Records', 'x' => 0, 'y' => 0, 'width' => 2, 'height' => 3],
                        (object) ['id' => 'astra-students', 'name' => 'Records', 'x' => 2, 'y' => 0, 'width' => 2, 'height' => 3],
                        (object) ['id' => 'astra-forms', 'name' => 'Records', 'x' => 0, 'y' => 3, 'width' => 2, 'height' => 3],
                        (object) ['id' => 'astra-assignments', 'name' => 'Records', 'x' => 2, 'y' => 3, 'width' => 2, 'height' => 3],
                    ],
                ],
            ]);
            $prefs->set('dashletsOptions', (object) [
                'astra-leads' => (object) [
                    'title' => 'Recent Leads & Inquiries',
                    'entityType' => 'Lead',
                    'displayRecords' => 6,
                    'sortBy' => 'createdAt',
                    'sortDirection' => 'desc',
                    'expandedLayout' => (object) [
                        'rows' => [
                            [(object) ['name' => 'name', 'link' => true], (object) ['name' => 'cAstraStatus']],
                            [(object) ['name' => 'cProgramOfInterest'], (object) ['name' => 'emailAddress']],
                        ],
                    ],
                ],
                'astra-students' => (object) [
                    'title' => 'Registered Students',
                    'entityType' => 'CStudent',
                    'displayRecords' => 6,
                    'sortBy' => 'createdAt',
                    'sortDirection' => 'desc',
                    'expandedLayout' => (object) [
                        'rows' => [
                            [(object) ['name' => 'name', 'link' => true], (object) ['name' => 'portalStatus']],
                            [(object) ['name' => 'program'], (object) ['name' => 'progressPercent']],
                        ],
                    ],
                ],
                'astra-forms' => (object) [
                    'title' => 'Formal Form Submissions',
                    'entityType' => 'CFormSubmission',
                    'displayRecords' => 6,
                    'sortBy' => 'createdAt',
                    'sortDirection' => 'desc',
                    'expandedLayout' => (object) [
                        'rows' => [
                            [(object) ['name' => 'referenceNumber', 'link' => true], (object) ['name' => 'formStatus']],
                            [(object) ['name' => 'fullName'], (object) ['name' => 'formType']],
                        ],
                    ],
                ],
                'astra-assignments' => (object) [
                    'title' => 'Student Milestones',
                    'entityType' => 'CAssignment',
                    'displayRecords' => 6,
                    'sortBy' => 'modifiedAt',
                    'sortDirection' => 'desc',
                    'expandedLayout' => (object) [
                        'rows' => [
                            [(object) ['name' => 'title', 'link' => true], (object) ['name' => 'assignmentStatus']],
                            [(object) ['name' => 'studentName'], (object) ['name' => 'score']],
                        ],
                    ],
                ],
            ]);
            $em->saveEntity($prefs);
            fwrite(STDERR, "info: [Astra] Configured Astra Overview dashboard for '{$adminUsername}'.\n");
        }
    }
}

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
