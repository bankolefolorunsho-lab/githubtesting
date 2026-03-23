mkdir k8s
   27  cd k8s
   28  vi
   29  touch pod.yaml
   30  kubectl create -f pod.yaml
   31  kubectl get pods
   33  kubectl get pods -o wide
   34  curl http://localhost:8080
   36  kubectl port-forward pod/nginx-deployment-abc123-xyz 8080:80
   37  # Forward host port 8080 → pod port 80
   38  kubectl port-forward pod/nginx 8080:80
   39  kubectl get pods
   40  kubectl delete pod nginx
   41  history

   git clone https://github.com/iam-veeramalla/Docker-Zero-to-Hero.git
   30  ls
   31  cd Docker-Zero-to-Hero/
   32  ls
   33  cd examples/
   34  ls
   35  cd python-web-app/
   36  ls
   37  docker build -t Bankyapp:v1
   38  docker
   39  docker build -t Bankyapp:v1
   40  [200~docker build -t Bankyapp:v1 .
   41  docker build -t banky/python-sample-app:v1
   42  ls -la
   43  docker build -t banky/python-sample-app:v1 .
   44  touch deployment.yaml
   45  kubectl apply -f depolyemnt.yaml
   46  kubectl apply -f deployemnt.yaml
   47  kubectl apply -f deployment.yaml
   48  kubectl apply -f deployment.yaml
   49  kubectl get deploy
   50  kubectl get pods
   51  kubectl get pods -o wide
   52  docker build -t banky/python-sample-app:v1 .
   53  kind load docker-image bankyapp:v1
   54  # 1. Go to project directory
   55  cd ~/OneDrive/Desktop/Devops/k8s/Docker-Zero-to-Hero/examples/python-web-app
   56  # 2. Build image
   57  docker build -t bankyapp:v1 .
   58  # 3. Verify image exists locally
   59  docker images | grep bankyapp
   60  # 4. Load into kind
   61  kind load docker-image bankyapp:v1
   62  # 5. Apply deployment
   63  kubectl apply -f deployment.yaml
   64  # 6. Watch pods
   65  kubectl get pods -
   66  kubectl get pods
   67  # Describe a specific pod
   68  kubectl describe pod sample-banky-app-8579748ff8-7xqfk
   69  # Check logs
   70  kubectl logs sample-banky-app-8579748ff8-7xqfk
   71  kubectl apply -f deployment.yaml
   72  kubectl get pods -o wide
   73  kubectl get pods -v=7
   74  kubectl port-forward pod/sample-banky-app-85746745d4-k9f9v-xyz 8080:8000
   75  kubectl port-forward pod/sample-banky-app-85746745d4-k9f9v 8080:8000
   76  touch service.yaml
   77  kubectl apply -f service.yaml
   78  kubectl get svc
   79  kubectl get svc
   80  kubectl edit python-banky-service
   81  kubectl edit svc python-banky-service
   82  kubectl edit svc python-banky-service
   83  kubectl get svc
   84  kubectl edit svc python-banky-service
   85  kubectl get svc
   86  kubectl edit svc python-banky-service
   87  kubectl get svc
   88  kubectl edit svc python-banky-service
   89  kubectl get svc
   90  kubectl port-forward pod/sample-banky-app-85746745d4-k9f9v 8080:8000
   91  touch ingress.yaml
   92  kubectl apply -f ingress.yaml
   93  kubectl get ingress
   94  kubectl apply -f https://raw.githubusercontent.com/metallb/metallb/v0.14.3/config/manifests/metallb-native.yaml
   95  kubectl wait --namespace metallb-system   --for=condition=ready pod   --selector=app=metallb   --timeout=90s
   96  docker network inspect kind | grep Subnet
   97  touch metallb-config.yaml
   98  kubectl apply -f metallb-config.yaml
   99  kubectl get svc
  100  kubectl edit svc python-banky-service
  101  kubectl get svc
  102  kubectl get pods
  103  kubectl get all
  104  ping foo.bar.com
  105  kubelet get ingress
  106  kubectl get ingress
  107  kubectl apply -f ingress.yaml
  108  kubectl get pods -n ingress-nginx
  109  kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/main/deploy/static/provider/kind/deploy.yaml
  110  kubectl wait --namespace ingress-nginx   --for=condition=ready pod   --selector=app.kubernetes.io/component=controller   --timeout=90s
  111  history