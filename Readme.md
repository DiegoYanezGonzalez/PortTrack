# PortTrack M7 – Repo de referencia
Incluye app demo, CI/CD, Kubernetes (canary), monitoreo, logs, seguridad y ChatOps.

## Estructura
- app/: servicio Node con `/metrics` y health checks + Dockerfile
- .github/workflows/: pipeline de CI/CD para build/push/deploy
- k8s/: manifiestos base, rollouts (canary) y monitoreo
- logging/: dos opciones (ELK y GFG) con docker-compose de ejemplo
- cloudwatch/: ejemplos de configuración del agente (si usas AWS)
- chatops/: scripts para Slack/Telegram y ejemplos Hubot
- diagramas/, docs/: diagrama Mermaid e informe

## Uso rápido
```bash
# 1) Build local (opcional)
docker build -t ms-buques:dev ./app && docker run -p 8080:8080 ms-buques:dev

# 2) Kubernetes (staging)
kubectl create ns staging
kubectl apply -n staging -f k8s/security/
kubectl apply -n staging -f k8s/base/
kubectl apply -n staging -f k8s/rollouts/

# 3) Monitoreo
kubectl apply -n staging -f k8s/monitoring/

# 4) Logs (ELK)
cd logging/elk && docker compose up -d
# 5) Logs (GFG)
cd ../gfg && docker compose up -d


# Despliegue y Monitoreo Continuo – PortTrack
Autor: Diego Yanez

## Estrategia
- Despliegue **Canary** con análisis de métricas y **rollback** automático.
- CI/CD con **GitHub Actions** y contenedor en **GHCR**.

## Monitoreo
- **Prometheus/Grafana/Alertmanager** para métricas, dashboards y alertas.
- Logs con **ELK** o **GFG** según tamaño/costo.

## Seguridad
- Secretos con **External Secrets Operator** → **AWS Secrets Manager**.

## ChatOps
- Notificaciones a **Slack/Telegram** y comandos de **rollouts** desde Slack.

## Pasos rápidos
1. Crear `staging` y aplicar `k8s/security/`, `k8s/base/`, `k8s/rollouts/`.
2. Configurar secrets del repo: `CR_PAT`, `KUBE_CONFIG`, `SLACK_WEBHOOK_URL`, `TELEGRAM_*`.
3. Hacer push a `main` para disparar CI/CD.
