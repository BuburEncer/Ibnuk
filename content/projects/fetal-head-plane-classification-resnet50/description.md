Classifies fetal head ultrasound images into several planes using transfer learning on ResNet50. Grad-CAM helps explain the model's predictions.

The dataset has 2,845 images across three planes: transcerebellar, transthalamic and transventricular. Transthalamic dominates, so training balances the classes with a WeightedRandomSampler and square-root smoothed class weights. The data is split 70/15/15 with a fixed seed.

The ImageNet-pretrained ResNet50 keeps every layer frozen except layer3 and layer4, topped with a small dropout head. It trains with Adam, a step learning-rate schedule and early stopping, which stopped the run at epoch 34.

On the 427-image test set the model reaches 0.83 accuracy and 0.83 weighted F1. Transventricular is the hardest class (precision 0.70) because its plane looks close to the others. Grad-CAM heatmaps from the last ResNet block show which parts of the scan drove each prediction, and the implementation is bundled so the notebook runs offline on Kaggle.
