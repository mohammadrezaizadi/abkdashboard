<script setup lang="ts">
import {ref, defineProps, defineEmits} from 'vue'
import type {Product} from "~/types/product";
import * as yup from "yup";
import moment from "moment/moment";
import type {FormSubmitEvent} from "#ui/types";
import {productRepository} from "~/repository/product_repository";


const { database } = useAppwrite()
const props = defineProps(["initProduct"])
const emit = defineEmits(["updated"])
const product = ref<Product|undefined>(props.initProduct)
const updateLoading = ref<boolean>(false)
const toast = useToast()
const productRepo = productRepository(database)
const schema = yup.object({
  name: yup.string().required('نام را بنویسید'),
  type: yup.string().required('نوع را بنویسید'),
  factory_price: yup.string().required('قیمت کارخانه را بنویسید'),
  market_price: yup.string().required('قیمت بازار را بنویسید'),
  jalali_year: yup.string().required('سال تولید را بنویسید'),
})

type Schema = yup.InferType<typeof schema>

const state = reactive({
  name: props.initProduct?.name,
  type: props.initProduct?.type,
  factory_price: props.initProduct?.factory_price,
  market_price: props.initProduct?.market_price,
  jalali_year: props.initProduct?.jalali_year,
  created_at: props.initProduct?.created_at ?? moment().format('YYYY-MM-DD HH:mm:ss'),
  updated_at: moment().format('YYYY-MM-DD HH:mm:ss'),
})




const  onSubmit = async (event: FormSubmitEvent<Schema>) => {
  updateLoading.value = true
  const res = await productRepo.update(state, product.value?.id)
  updateLoading.value = false
  if(res){
    product.value = res
    emit("updated", product.value)
    toast.add({title: "محصول بروزرسانی شد"})
  }else{
    toast.add({title: "مشکلی در بروزرسانی محصول رخ داد.", color: "red"})
  }

}




</script>


<template>
  <UForm @submit="onSubmit" :schema="schema" :state="state" class="flex flex-row items-end">

    <UFormGroup label="نام" name="name" class="basis-3/12 pl-4">
      <UInput v-model="state.name" size="md" placeholder="نام"/>
      <div class="h-6"></div>
    </UFormGroup>

    <UFormGroup label="نوع" name="type" class="basis-3/12 pl-4">
      <UInput v-model="state.type" size="md" placeholder="نوع"/>
      <div class="h-6"></div>
    </UFormGroup>

    <UFormGroup label="قیمت کارخانه" name="factory_price" class="basis-2/12 pl-4">
      <UInput type="number" v-model="state.factory_price" size="md" placeholder="قیمت کارخانه"/>
      <div class="h-6">
        <span class="text-xs text-gray-500">{{state.factory_price?.toLocaleString('en-US') ?? '0'}}</span>
      </div>
    </UFormGroup>

    <UFormGroup label="قیمت بازار" name="market_price"  class="basis-2/12 pl-4">
      <UInput type="number" v-model="state.market_price" size="md" placeholder="قیمت بازار"/>
      <div class="h-6">
        <span class="text-xs text-gray-500">{{state.market_price?.toLocaleString('en-US') ?? '0'}}</span>
      </div>

    </UFormGroup>

    <UFormGroup label="سال تولید" name="jalali_year"  class="basis-1/12 pl-4">
      <UInput type="number" v-model="state.jalali_year" size="md" placeholder="سال تولید"/>
      <div class="h-6"></div>
    </UFormGroup>

    <div  class="basis-1/6 flex flex-col justify-center items-center">
      <UButton :loading="updateLoading" type="submit" label="بروزرسانی" class="h-9"/>
      <div class="h-6"></div>
    </div>

  </UForm>
</template>

<style scoped>

</style>