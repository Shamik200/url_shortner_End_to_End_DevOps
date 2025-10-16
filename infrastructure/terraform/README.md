This Terraform setup is switched to "local mode" to avoid AWS dependencies.

What it does
- Uses the `null` provider to run `kubectl apply -f ../kubernetes` during `terraform apply`.
- Supports destroying the manifests via `terraform destroy` (runs `kubectl delete -f ../kubernetes`).

Prerequisites
- kubectl installed and configured (~/.kube/config)
- A local Kubernetes cluster running (minikube, kind, Docker Desktop, etc.)
- Terraform v1.0+ installed

Usage
1. Start a local cluster (example using minikube):

   minikube start

2. Initialize Terraform plugins in this folder:

   cd infrastructure/terraform
   terraform init

3. Run a plan to preview:

   terraform plan

4. Apply (this will run `kubectl apply -f ../kubernetes`):

   terraform apply

5. To tear down (this will run `kubectl delete -f ../kubernetes`):

   terraform destroy

Options
- To skip applying manifests with Terraform (you can still manage terraform state), pass:

  terraform apply -var='apply_manifests=false'

Notes
- This approach simplifies local development and CI where you don't want to provision cloud infra.
- For production, replace this with your cloud provider configuration (AWS EKS module) and proper credentials.

Manual cleanup
- If you used `terraform apply` to run kubectl, to delete the resources manually run:

   kubectl delete -f ../kubernetes --kubeconfig=~/.kube/config

   # or use your kubeconfig path if different

