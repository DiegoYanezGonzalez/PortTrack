pipeline {
  agent any
  environment {
    REGISTRY = "ghcr.io/${env.GITHUB_REPO_OWNER ?: 'owner' }"
    IMAGE_NAME = "porttrack/ms-buques"
    KUBE_NAMESPACE = "staging"
  }
  stages {
    stage('Checkout'){ steps { checkout scm } }
    stage('Build Image') {
      steps {
        sh '''
          docker build -t $REGISTRY/$IMAGE_NAME:$GIT_COMMIT app
          echo $CR_PAT | docker login ghcr.io -u $GITHUB_ACTOR --password-stdin
          docker push $REGISTRY/$IMAGE_NAME:$GIT_COMMIT
        '''
      }
    }
    stage('Deploy Canary') {
      steps {
        sh '''
          mkdir -p $HOME/.kube && echo "$KUBE_CONFIG" | base64 -d > $HOME/.kube/config
          curl -sLO https://github.com/argoproj/argo-rollouts/releases/latest/download/kubectl-argo-rollouts-linux-amd64
          sudo install -m 555 kubectl-argo-rollouts-linux-amd64 /usr/local/bin/kubectl-argo-rollouts
          sed -i "s#REPLACE_IMAGE#$REGISTRY/$IMAGE_NAME:$GIT_COMMIT#g" k8s/rollouts/canary-rollout.yaml
          kubectl apply -n $KUBE_NAMESPACE -f k8s/base/
          kubectl apply -n $KUBE_NAMESPACE -f k8s/rollouts/
        '''
      }
    }
  }
}
