Tells AI-generated faces from real ones with ViT-Base/16, compared against a CNN baseline.

The model is trained on a balanced 15,000-image subset of the 140K Real and Fake Faces dataset, split 70/10/20 with stratification. ViT-Base/16, pretrained on ImageNet-21k, gets a new two-class head and is fine-tuned with AdamW, label smoothing, cosine annealing and early stopping.

On the test set it scores 99.23% accuracy, 99.24% F1 and 99.96% AUC-ROC. ResNet-50 and EfficientNet-B0 are trained with the same setup for comparison. Robustness tests check how predictions hold up under JPEG compression, lower resolution and Gaussian noise, and attention rollout maps show where the model looks.

A Streamlit demo lets you upload a face photo and pick one of the three models to get a Real or AI-Generated label with its probability.
