import { tesloApi } from "../../config/api/tesloApi"
import { Product } from "../../domain/entities/product"
import type { TesloProduct } from "../../infraestructure/interfaces/teslo-product.response"
import { ProductMapper } from "../../infraestructure/mappers/product.mapper"


export const getProductsByPage = async( page: number, limit: number = 20):Promise<Product[]> => {

    console.log({page, limit})

    try {
        
        const { data } = await tesloApi.get<TesloProduct[]>(`/products?offset=${page * 10}&limit=${limit}`)

        const products = data.map( tesloProduct => ProductMapper.tesloProductToEntity( tesloProduct))

        return products

    } catch (error) {
        console.log(error)
        throw new Error('Error gettting products')
    }

}