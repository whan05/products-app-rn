import { API_URL } from "../../config/api/tesloApi";
import { Product } from "../../domain/entities/product";
import { TesloProduct } from "../interfaces/teslo-product.response";


export class ProductMapper {

    static tesloProductToEntity( testloProduct: TesloProduct):Product {

        return {
            id: testloProduct.id,
            title: testloProduct.title,
            price: testloProduct.price,
            description: testloProduct.description,
            slug: testloProduct.slug,
            stock: testloProduct.stock,
            sizes: testloProduct.sizes,
            gender: testloProduct.gender,
            tags: testloProduct.tags,
            images: testloProduct.images.map(
                image => `${API_URL}/files/product/${image}`
            )
        }

    }

}