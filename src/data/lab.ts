export type LabImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type LabProject = {
  slug: string;
  title: string;
  href: string;
  description: string;
  details: string[];
  stack: string[];
  logo: 'pytorch' | 'opencv';
  created: string;
  cover?: string;
  images: LabImage[];
  metrics?: { label: string; value: string }[];
  team?: string;
  featured: boolean;
};

export const labProjects: LabProject[] = [
  {
    slug: 'variational-dl',
    title: 'Variational Deep Learning',
    href: 'https://github.com/IvLabs/Variational-DL',
    description:
      'PyTorch implementations of vanilla, denoising, sparse, contractive, and variational autoencoders, plus DCGAN and CGAN, benchmarked on MNIST and CIFAR-10.',
    details: [
      'Implemented encoder–decoder models that reconstruct or generate images from a compressed latent representation.',
      'Denoising models recover clean digits from Gaussian-noised MNIST inputs. Sparse models add KL or L1 penalties on hidden activations.',
      'The variational autoencoder maps the bottleneck to a mean and variance, samples with the reparameterization trick, and trains with MSE + KL loss. Reported train/test loss: 2.0276 / 1.9304 after 10 epochs.',
      'DCGAN on CIFAR-10 uses strided convolutions, batch norm, and the paper hyperparameters; reported FID 80.3. CGAN conditions generation on class labels; reported FID 70.63.',
    ],
    stack: ['PyTorch', 'MNIST', 'CIFAR-10', 'VAE', 'DCGAN', 'CGAN'],
    logo: 'pytorch',
    created: 'December 2020',
    cover: '/projects/vae/test-output.png',
    images: [
      { src: '/projects/vanilla/output.jpg', alt: 'Vanilla autoencoder reconstructions', caption: 'Vanilla autoencoder: input vs reconstruction' },
      { src: '/projects/vanilla/loss.jpg', alt: 'Vanilla autoencoder loss', caption: 'Vanilla autoencoder training loss' },
      { src: '/projects/denoise/output.jpg', alt: 'Denoising autoencoder outputs', caption: 'Denoising autoencoder on noisy MNIST' },
      { src: '/projects/denoise/loss.jpg', alt: 'Denoising autoencoder loss', caption: 'Denoising autoencoder training loss' },
      { src: '/projects/sparse/l1.jpg', alt: 'Sparse autoencoder L1 outputs', caption: 'Sparse autoencoder with L1 penalty' },
      { src: '/projects/sparse/kl.jpg', alt: 'Sparse autoencoder KL outputs', caption: 'Sparse autoencoder with KL penalty' },
      { src: '/projects/sparse/loss-l1.jpg', alt: 'Sparse L1 loss', caption: 'Sparse autoencoder L1 loss' },
      { src: '/projects/sparse/loss-kl.jpg', alt: 'Sparse KL loss', caption: 'Sparse autoencoder KL loss' },
      { src: '/projects/contractive/output.jpg', alt: 'Contractive autoencoder outputs', caption: 'Contractive autoencoder reconstructions' },
      { src: '/projects/contractive/loss.jpg', alt: 'Contractive autoencoder loss', caption: 'Contractive autoencoder training loss' },
      { src: '/projects/vae/test-output.png', alt: 'VAE test reconstructions', caption: 'VAE test-set reconstructions' },
      { src: '/projects/vae/loss.png', alt: 'VAE training loss', caption: 'VAE training loss' },
      { src: '/projects/vae/random.png', alt: 'VAE random sample', caption: 'VAE randomly generated digit' },
      { src: '/projects/vae/transition.gif', alt: 'VAE latent interpolation', caption: 'Latent-space transition of generated digits' },
      { src: '/projects/dcgan/comparison.png', alt: 'DCGAN real vs generated CIFAR-10', caption: 'DCGAN: real vs generated CIFAR-10 images' },
      { src: '/projects/dcgan/loss.png', alt: 'DCGAN loss', caption: 'DCGAN training loss' },
      { src: '/projects/cgan/architecture.png', alt: 'CGAN architecture', caption: 'CGAN compared with a standard GAN' },
      { src: '/projects/cgan/comparison.png', alt: 'CGAN real vs generated images', caption: 'CGAN: original vs generated CIFAR-10 images' },
      { src: '/projects/cgan/generated.gif', alt: 'CGAN generated samples', caption: 'CGAN generated CIFAR-10 samples' },
      { src: '/projects/cgan/d-loss.png', alt: 'CGAN discriminator loss', caption: 'CGAN discriminator loss' },
      { src: '/projects/cgan/g-loss.png', alt: 'CGAN generator loss', caption: 'CGAN generator loss' },
    ],
    metrics: [
      { label: 'VAE test loss', value: '1.9304' },
      { label: 'DCGAN FID', value: '80.3' },
      { label: 'CGAN FID', value: '70.63' },
    ],
    team: 'IvLabs team project; Siddharth Singh is a listed contributor.',
    featured: true,
  },
  {
    slug: 'object-detection',
    title: 'Object Detection and Segmentation',
    href: 'https://github.com/IvLabs/Object-Detection',
    description:
      'Classical and deep detectors: Overfeat-style sliding windows, YOLOv1 on Pascal VOC, and U-Net semantic segmentation.',
    details: [
      'Raccoon detector trains classifier and regressor heads, then replaces fully connected layers with convolutions so a full image can be scored in one pass.',
      'YOLOv1 uses a pretrained ResNet-18 backbone and predicts box offsets, confidence, and class scores on Pascal VOC 2007. README reports 70.30% on the VOC test set after fine-tuning.',
      'U-Net segments Pascal VOC 2007 into 21 classes, including background, with a contracting path, bottleneck, and skip-connected expansive path.',
    ],
    stack: ['PyTorch', 'YOLOv1', 'U-Net', 'Overfeat', 'Pascal VOC', 'OpenCV'],
    logo: 'pytorch',
    created: 'January 2022',
    cover: '/projects/yolo/result-1.jpg',
    images: [
      { src: '/projects/overfeat/architecture.png', alt: 'Convolutional sliding window diagram', caption: 'Convolutional sliding-window feature map' },
      { src: '/projects/overfeat/result-1.png', alt: 'Raccoon detection result', caption: 'Raccoon detector output' },
      { src: '/projects/overfeat/result-2.png', alt: 'Raccoon detection result 2', caption: 'Raccoon detector second output' },
      { src: '/projects/overfeat/result-3.png', alt: 'Raccoon detection result 3', caption: 'Raccoon detector third output' },
      { src: '/projects/overfeat/result-4.png', alt: 'Raccoon detection result 4', caption: 'Raccoon detector fourth output' },
      { src: '/projects/overfeat/result-5.png', alt: 'Raccoon detection result 5', caption: 'Raccoon detector fifth output' },
      { src: '/projects/overfeat/loss.png', alt: 'Overfeat training loss', caption: 'Raccoon detector loss vs iterations' },
      { src: '/projects/overfeat/nb-6.png', alt: 'Raccoon notebook sample', caption: 'Sample raccoon image from the Overfeat notebook' },
      { src: '/projects/yolo/result-1.jpg', alt: 'YOLO dog detection', caption: 'YOLOv1 detection on Pascal VOC' },
      { src: '/projects/yolo/result-2.jpg', alt: 'YOLO second detection result', caption: 'YOLOv1 second evaluation image' },
      { src: '/projects/yolo/train-loss.png', alt: 'YOLO training loss', caption: 'YOLOv1 training loss' },
      { src: '/projects/yolo/loss-acc.png', alt: 'YOLO loss vs accuracy', caption: 'YOLOv1 loss and accuracy' },
      { src: '/projects/unet/architecture.png', alt: 'U-Net architecture', caption: 'U-Net contracting and expansive paths' },
      { src: '/projects/unet/result-1.jpg', alt: 'U-Net segmentation result', caption: 'U-Net segmentation output' },
      { src: '/projects/unet/result-2.jpg', alt: 'U-Net second segmentation result', caption: 'U-Net second evaluation image' },
      { src: '/projects/unet/result-3.jpg', alt: 'U-Net third segmentation result', caption: 'U-Net third evaluation image' },
      { src: '/projects/unet/result-4.jpg', alt: 'U-Net fourth segmentation result', caption: 'U-Net fourth evaluation image' },
      { src: '/projects/unet/result-5.jpg', alt: 'U-Net fifth segmentation result', caption: 'U-Net fifth evaluation image' },
      { src: '/projects/unet/metric-1.png', alt: 'U-Net metric plot', caption: 'U-Net evaluation plot' },
      { src: '/projects/unet/metric-2.png', alt: 'U-Net second metric plot', caption: 'U-Net second evaluation plot' },
    ],
    metrics: [
      { label: 'YOLOv1 VOC test', value: '70.30%' },
      { label: 'U-Net classes', value: '21' },
    ],
    team: 'IvLabs team project.',
    featured: true,
  },
  {
    slug: 'autoencoders',
    title: 'AutoEncoders',
    href: 'https://github.com/SIDDXSingh/AutoEncoders',
    description: 'Notebook implementations of vanilla, denoising, and variational autoencoders on MNIST and CIFAR-10.',
    details: [
      'Vanilla autoencoder compresses MNIST digits and reconstructs them from the bottleneck.',
      'Denoising autoencoder is trained to recover clean digits from corrupted inputs.',
      'VAE notebooks cover MNIST and CIFAR-10, including reconstruction and latent sampling experiments.',
    ],
    stack: ['PyTorch', 'MNIST', 'CIFAR-10'],
    logo: 'pytorch',
    created: 'June 2021',
    cover: '/projects/autoencoders/nb-13.png',
    images: [
      { src: '/projects/autoencoders/nb-1.png', alt: 'Autoencoder training curve', caption: 'Training curve from the autoencoder notebook' },
      { src: '/projects/autoencoders/nb-4.png', alt: 'Autoencoder notebook output', caption: 'Notebook evaluation output' },
      { src: '/projects/autoencoders/nb-6.png', alt: 'Autoencoder notebook output 2', caption: 'Additional notebook evaluation output' },
      { src: '/projects/autoencoders/nb-13.png', alt: 'CIFAR-10 VAE reconstructions', caption: 'CIFAR-10 VAE: input vs reconstruction' },
    ],
    featured: true,
  },
  {
    slug: 'mnist',
    title: 'MNIST classifier',
    href: 'https://github.com/SIDDXSingh/MNIST',
    description: 'Digit classification notebook with about 91% test accuracy.',
    details: [
      'Trains a neural classifier on MNIST handwritten digits.',
      'Tracks cost over iterations; the notebook reports roughly 91% test accuracy.',
    ],
    stack: ['Python', 'MNIST', 'Neural networks'],
    logo: 'pytorch',
    created: 'March 2021',
    cover: '/projects/mnist/nb-1.png',
    images: [{ src: '/projects/mnist/nb-1.png', alt: 'MNIST training cost curve', caption: 'Cost vs iteration from the MNIST notebook' }],
    metrics: [{ label: 'Test accuracy', value: '~91%' }],
    featured: true,
  },
  {
    slug: 'rcnn',
    title: 'RCNN experiments',
    href: 'https://github.com/SIDDXSingh/RCNN',
    description: 'Region-based object detection experiments in a notebook workflow.',
    details: [
      'Explores region-based convolutional detection: propose regions, classify them, and inspect detections.',
      'Notebook outputs include sample images used while testing the detection pipeline.',
    ],
    stack: ['Python', 'RCNN', 'Computer vision'],
    logo: 'pytorch',
    created: 'July 2021',
    cover: '/projects/rcnn/nb-1.png',
    images: [{ src: '/projects/rcnn/nb-1.png', alt: 'RCNN notebook sample image', caption: 'Sample image from the RCNN notebook' }],
    featured: true,
  },
  {
    slug: 'isl',
    title: 'Indian Sign Language detection',
    href: 'https://github.com/SIDDXSingh/INDIAN-SIGN-LANGUAGE-DETECTION',
    description: 'Real-time ISL number detection with OpenCV contours, convex hulls, and finger-angle rules.',
    details: [
      'Detects static Indian Sign Language numbers using both hands, without a trained classifier database.',
      'Pipeline: skin mask, contour extraction, convex hull, fingertip filtering, and angle checks. Convexity defects help separate 4 and 5.',
      'Designed for real-time webcam use. Team project with Prathmesh Ringe, Moskhoda Barhate, and Himanshu Mahajan.',
    ],
    stack: ['OpenCV', 'Python', 'Contours', 'Convex hull'],
    logo: 'opencv',
    created: 'August 2020',
    images: [],
    team: 'Team project.',
    featured: true,
  },
  {
    slug: 'hough',
    title: 'Hough line transform',
    href: 'https://github.com/SIDDXSingh/Hough-Transform-and-lines',
    description: 'Hough line detection implemented from scratch with NumPy, then drawn with OpenCV.',
    details: [
      'Thresholds gradient edges, votes in (d, theta) Hough space, and recovers line parameters from accumulator peaks.',
      'Includes a minimum-distance filter so nearby duplicate lines are suppressed.',
    ],
    stack: ['NumPy', 'OpenCV', 'Python'],
    logo: 'opencv',
    created: 'August 2020',
    cover: '/projects/hough/output.png',
    images: [
      { src: '/projects/hough/output.png', alt: 'Hough transform evaluation panels', caption: 'Original, edges, Hough space, and detected line' },
      { src: '/projects/hough/input.jpg', alt: 'Hough input sample', caption: 'Sample input used for line detection' },
      { src: '/projects/hough/input-2.jpg', alt: 'Hough second input sample', caption: 'Second sample input' },
    ],
    featured: false,
  },
  {
    slug: 'virtual-pad',
    title: 'OpenCV virtual pad',
    href: 'https://github.com/SIDDXSingh/OpenCV-VIRTUAL-PAD',
    description: 'Webcam drawing pad that tracks a red object as a stylus using HSV masks and contours.',
    details: [
      'Converts frames to HSV, thresholds red, finds the largest contour, and draws at the minimum enclosing circle center.',
      'Includes brush-size controls on the live canvas.',
    ],
    stack: ['OpenCV', 'Python', 'HSV tracking'],
    logo: 'opencv',
    created: 'July 2020',
    cover: '/projects/virtualpad/capture.png',
    images: [
      { src: '/projects/virtualpad/colour.png', alt: 'Colour tracking mask', caption: 'Tracked red object used as the stylus' },
      { src: '/projects/virtualpad/threshold.png', alt: 'Thresholded tracking mask', caption: 'Thresholded mask before contour tracking' },
      { src: '/projects/virtualpad/capture.png', alt: 'Virtual pad drawing output', caption: 'Live drawing on the virtual pad' },
    ],
    featured: false,
  },
  {
    slug: 'colour-search',
    title: 'Colour image search',
    href: 'https://github.com/SIDDXSingh/Colour-Based-Image-Search-Engine',
    description: 'MATLAB colour-histogram image search over themed image sets.',
    details: [
      'Indexes images by colour features and retrieves nearest matches for a query image.',
      'Demo sets include BBT, Hobbit, House MD, and Simpsons frames.',
    ],
    stack: ['MATLAB', 'Colour histograms'],
    logo: 'opencv',
    created: 'May 2020',
    cover: '/projects/colour/hobbit1.jpg',
    images: [
      { src: '/projects/colour/hobbit1.jpg', alt: 'Hobbit dataset sample', caption: 'Sample from the Hobbit image set' },
      { src: '/projects/colour/hobbit2.jpg', alt: 'Hobbit dataset sample 2', caption: 'Second Hobbit sample' },
      { src: '/projects/colour/bbt1.jpg', alt: 'BBT dataset sample', caption: 'Sample from the BBT image set' },
      { src: '/projects/colour/bbt2.jpg', alt: 'BBT dataset sample 2', caption: 'Second BBT sample' },
      { src: '/projects/colour/sp1.jpg', alt: 'Simpsons dataset sample', caption: 'Sample from the Simpsons image set' },
      { src: '/projects/colour/md1.jpg', alt: 'House MD dataset sample', caption: 'Sample from the House MD image set' },
    ],
    featured: false,
  },
  {
    slug: 'canny',
    title: 'Canny edge detector',
    href: 'https://github.com/SIDDXSingh/Canny-Edge',
    description: 'Canny edge detection from scratch in NumPy: Gaussian blur, Sobel gradients, NMS, and hysteresis.',
    details: [
      'Implements the full Canny pipeline without OpenCV’s built-in Canny call.',
      'Uses stride tricks for faster convolution, non-maximum suppression by gradient direction, and hysteresis thresholding.',
    ],
    stack: ['NumPy', 'Python', 'Canny'],
    logo: 'opencv',
    created: 'August 2020',
    images: [],
    featured: false,
  },
];

export function getLabProject(slug: string): LabProject | undefined {
  return labProjects.find((project) => project.slug === slug);
}
