import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applyDocumentSeo, resolveStaticRouteSeo } from '../../utils/seo';

export const RouteSeoManager: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveStaticRouteSeo(pathname);
    applyDocumentSeo(seo);
  }, [pathname]);

  return null;
};
