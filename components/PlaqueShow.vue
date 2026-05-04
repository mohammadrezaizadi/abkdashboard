<script lang="ts" setup>

import {usePlaqueAlphabetListState} from "~/composables/usePlaqueAlphabetListState";
const usePlaqueAlphabetList = usePlaqueAlphabetListState()
const props = defineProps(['plaque', 'textClass'])


function parsePlaque(plaque: string|null|undefined): [string, string, string, string] {


  if(plaque){
    const part1 = plaque.substring(0, 2); // دو حرف اول
    const part2 = plaque.substring(2, 4); // دو حرف دوم
    const part3 = plaque.substring(4, 7); // سه حرف سوم
    const part4 = plaque.substring(7, 9); // دو حرف آخر

    const plaqueAlphabet = usePlaqueAlphabetList.value.find(element => element.number === part2);

    return [part1, plaqueAlphabet?.title ?? usePlaqueAlphabetList.value[0].title, part3, part4];
  }

  return ["", usePlaqueAlphabetList.value[0].title, "", ""];

}



</script>

<template>
  <div class="bg-[#051438FF] rounded-lg border-2 border-[#051438FF] dark:border-primary-700 aspect-plaque bg-white dark:bg-gry-400">
    <div class="flex rounded-lg w-full h-full">


      <div class="flex flex-grow">


        <div class="flex flex-col basis-1/4 items-center border-l-2 border-[#051438FF] bg-white dark:bg-gry-400 rounded-r-xl">
          <div class="w-full  flex-none px-1 mt-1">
            <img src="/icons/iran-plaque-name.svg" class="w-full h-2"  alt=""/>
          </div>
          <div class="p-1 flex-grow w-full">
            <div class=" flex w-full h-full bg-gry-50 dark:bg-gry-600 items-center justify-center rounded">
              <span class="text-gry-500 dark:text-white font-bold" :class="textClass">{{parsePlaque(plaque)[3]}}</span>
            </div>
          </div>
        </div>

        <div class="basis-1/4 flex py-1 bg-gry-50 items-center justify-center m-1 rounded dark:bg-gry-600">
          <span class="text-gry-500 dark:text-white font-bold" :class="textClass">{{parsePlaque(plaque)[2]}}</span>
        </div>

        <div class="basis-1/4 flex py-1 bg-gry-50 items-center justify-center my-1 rounded dark:bg-gry-600">
          <span class="text-gry-500 dark:text-white font-bold" :class="textClass">{{parsePlaque(plaque)[1]}}</span>
        </div>

        <div class="basis-1/4 flex py-1 bg-gry-50 items-center justify-center m-1 rounded dark:bg-gry-600">
          <span class="text-gry-500 dark:text-white font-bold" :class="textClass">{{parsePlaque(plaque)[0]}}</span>
        </div>


      </div>

      <img src="/icons/iran-plaque-banner.svg" class="flex-none bg-[#1F3C89] h-full w-[20px] rounded-l-md"  alt=""/>

    </div>
  </div>
</template>

<style scoped></style>
