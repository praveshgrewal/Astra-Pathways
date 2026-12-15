import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applyDocumentSeo, resolveStaticRouteSeo } from '../../utils/seo';

export const RouteSeoManager: React.FC = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const seo = resolveStaticRouteSeo(pathname, search);
    applyDocumentSeo(seo);
  }, [pathname, search]);

  return null;
};
