# 📚 doc/ — Documentación de la plataforma Delify

Documentación operativa/de despliegue. Pensada para el pasaje a **producción en dokploy**.

| Documento | Qué cubre |
|---|---|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Qué apps existen, **rutas reales**, cuál es la canónica y cuáles son "ramas secas" |
| [DEPLOYMENT-DOKPLOY.md](./DEPLOYMENT-DOKPLOY.md) | Paso a paso para desplegar en dokploy + mapa de variables de entorno |
| [DEPLOY-VERCEL-STOREFRONT.md](./DEPLOY-VERCEL-STOREFRONT.md) | Deploy en Vercel del storefront solo (sin panel/OPV), con NVIDIA NIM |
| [SECURITY.md](./SECURITY.md) | Hallazgos de seguridad y checklist antes de prod |
| [BRANDING.md](./BRANDING.md) | Paleta Delify, assets y dónde se aplican |

Los **valores reales** de las variables viven en `/secrets` (no versionado). Ver `/secrets/README.md`.
