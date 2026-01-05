import { ProductFeature } from "./product-feature";
import { ProductImage } from "./product-image";
import { ProductMetric } from "./product-metric";

export interface Product {
  id: string;
  title: string;
  description: string;
  image: ProductImage;
  metrics: ProductMetric[];
  features: ProductFeature[];
}
