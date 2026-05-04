import {Databases, Query} from "appwrite";
import type {CarPrice} from "~/types/car_price";


export const carPriceRepository = (databases : Databases) => ({


    async indexWithBrand(brandIds:string[],searchText:string, limit:number, offset:number): Promise<[CarPrice[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "products",
                [
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.orderDesc("updated_at"),
                    Query.or([
                        Query.equal("brand_id", brandIds),
                        Query.equal("parent_brand_id", brandIds),
                    ]),
                    Query.or([
                        Query.contains("name", searchText ?? ''),
                        Query.contains("type", searchText ?? ''),
                    ])
                ]
            )

            console.log(`indexWithBrand total: ${response.total}`)

            let items:CarPrice[] = [];
            for(const item of response.documents){
                let data:CarPrice = {
                    id: item.$id,
                    brand_id: item.brand_id,
                    parent_brand_id: item.parent_brand_id,
                    name: item.name,
                    market_price: item.market_price,
                    factory_price: item.factory_price,
                    type: item.type,
                };
                items.push(data)
            }

            return [items, response.total];

        }catch (e) {
            console.log("e")
            console.log(e)
            return [null, 0];
        }
    },


})