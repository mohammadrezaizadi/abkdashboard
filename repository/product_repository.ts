import {ID, Permission, Query, Role} from "appwrite";
import type {Product} from "~/types/product";
import {UserLabelEnums} from "~/enums/user_label_enums";


export const productRepository = (databases : any) => ({


    async index(offset:number, limit:number, searchText: string|null|undefined): Promise<[Product[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "products",
                [
                    Query.or([
                        Query.contains("name", searchText ?? ""),
                        Query.contains("label", searchText ?? ""),
                        Query.contains("type", searchText ?? ""),
                    ]),
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.orderDesc("updated_at"),
                ]
            )

            console.log(`products total: ${response.total}`)

            let products:Product[] = [];
            for(const item of response.documents){
                let data:Product = {
                    id: item.$id,
                    name: item.name,
                    type: item.type,
                    factory_price: item.factory_price,
                    market_price: item.market_price,
                    brand_id: item.brand_id,
                    parent_brand_id: item.parent_brand_id,
                    active: item.active,
                    year: item.year,
                    jalali_year: item.jalali_year,
                    created_at: item.created_at,
                    updated_at: item.updated_at,
                };
                products.push(data)
            }

            return [products, response.total];

        }catch (e) {
            return [null, 0];
        }
    },



    async indexWithParentId(parentId:string, offset:number, limit:number, searchText: string|null|undefined): Promise<[Product[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "products",
                [
                    Query.or([
                        Query.contains("name", searchText ?? ""),
                        Query.contains("label", searchText ?? ""),
                        Query.contains("type", searchText ?? ""),
                    ]),
                    Query.contains("brand_id", parentId),
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.orderDesc("updated_at"),
                ]
            )

            console.log(`products total: ${response.total}`)

            let products:Product[] = [];
            for(const item of response.documents){
                let data:Product = {
                    id: item.$id,
                    name: item.name,
                    type: item.type,
                    factory_price: item.factory_price,
                    market_price: item.market_price,
                    brand_id: item.brand_id,
                    parent_brand_id: item.parent_brand_id,
                    active: item.active,
                    year: item.year,
                    jalali_year: item.jalali_year,
                    created_at: item.created_at,
                    updated_at: item.updated_at,
                };
                products.push(data)
            }

            return [products, response.total];

        }catch (e) {
            return [null, 0];
        }
    },



     async get(id:string): Promise<Product|null> {

         try {

             const response = await databases.getDocument(
                 "main",
                 "products",
                 id
             )

             console.log(`product get ${id}: ${response}`)

             return  {
                 id: response.$id,
                 name: response.name,
                 type: response.type,
                 factory_price: response.factory_price,
                 market_price: response.market_price,
                 brand_id: response.brand_id,
                 parent_brand_id: response.parent_brand_id,
                 active: response.active,
                 year: response.year,
                 jalali_year: response.jalali_year,
                 created_at: response.created_at,
                 updated_at: response.updated_at,
             };

         }catch (e) {
             return null;
         }
     },


     async create(formData:any): Promise<Product|null> {

         try {

             const response = await databases.createDocument(
                 "main",
                 "products",
                 ID.unique(),
                 JSON.stringify(formData),
             )

             console.log(`create product: ${response}`)

             return   {
                 id: response.$id,
                 name: response.name,
                 type: response.type,
                 factory_price: response.factory_price,
                 market_price: response.market_price,
                 brand_id: response.brand_id,
                 parent_brand_id: response.parent_brand_id,
                 active: response.active,
                 year: response.year,
                 jalali_year: response.jalali_year,
                 created_at: response.created_at,
                 updated_at: response.updated_at,
             };

         }catch (e) {
             return null;
         }
     },

    async update(formData:any, id:any): Promise<Product|null> {

        try {

            const response = await databases.updateDocument(
                "main",
                "products",
                id,
                JSON.stringify(formData),
            )

            console.log(`update product ${id}: ${response.status}`)

            return   {
                id: response.$id,
                name: response.name,
                type: response.type,
                factory_price: response.factory_price,
                market_price: response.market_price,
                brand_id: response.brand_id,
                parent_brand_id: response.parent_brand_id,
                active: response.active,
                year: response.year,
                jalali_year: response.jalali_year,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };

        }catch (e) {
            console.log(e)
            return null;
        }
    },



     async delete(id:any): Promise<boolean> {

         try {

             await databases.deleteDocument(
                 "main",
                 "products",
                 id
             )

             console.log(`delete product ${id}`)

             return true;

         }catch (e) {
             console.log(e)
             return false;
         }
     }




})