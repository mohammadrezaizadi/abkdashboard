<script lang="ts" setup>
import {ref, onMounted} from 'vue';
import {userRepository} from '~/repository/user_repository';
import {inquiriesRepository} from '~/repository/inquiries_repository';
import type {User} from '~/types/user';
import UserPasswordStatusBadge from "~/components/user/UserPasswordStatusBadge.vue";
import {
  generateAvatarLink,
  generateProfileImageIdLink,
  generateVideoSelfieLink
} from "~/utils/generateAppwriteFileLink";
import {timeToAgo} from "~/utils/helper";

// Initializing user repository and utility functions
const {functions, database} = useAppwrite();
const userRepo = userRepository(functions, database);
const inquiriesRepo = inquiriesRepository(functions)

// Setting up route and user session
const route = useRoute();
const userSession = useCookie<User | null>('userSession');

// Initializing reactive variables
const fetchUserLoading = ref(false);
const changePasswordRequests = ref<any>(null);
const user = ref<User | null>(null);

// Defining page metadata and SEO settings
definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
});
useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - مشخصات کاربر الکترونیکی',
});

// Fetch user data when component is mounted
onMounted(async () => {
  await fetchUser();
  await getChangePasswordRequests(route.params.id);
});

// Function to fetch user data based on route parameter
async function fetchUser() {
  fetchUserLoading.value = true;
  user.value = await userRepo.getWithId(route.params.id);
  fetchUserLoading.value = false;
}

// Function for create user shahkar inquiry
async function createUserShahkarInquiry(user: User) {
  fetchUserLoading.value = true;
  await inquiriesRepo.userShahkar({
    user_id: user?.id,
    mobile: user?.mobile,
    national_code: user?.national_code,
    force: true,
  })
  fetchUserLoading.value = false;
  await fetchUser();
}

// Function for create civil registry inquiry
async function createCivilRegistryInquiry(user: User) {
  fetchUserLoading.value = true;
  await inquiriesRepo.userCivilRegistry({
    user_id: user?.id,
    birth_date: user?.birth_date,
    national_code: user?.national_code,
    force: true,
  })
  fetchUserLoading.value = false;
  await fetchUser();
}

function canCreateUserShahkarInquiry(user: User) {
  return user?.mobile && user?.national_code;
}

function canCreateCivilRegistryInquiry(user: User) {
  return user?.birth_date && user?.national_code;
}

function hasChangePasswordRequest(user: User) {
  const status = user?.change_password_request_status;
  return status && status !== 'accept';
}

async function getChangePasswordRequests(userId: any) {
  fetchUserLoading.value = true;
  changePasswordRequests.value = await userRepo.getChangePasswordRequests(userId);
  fetchUserLoading.value = false;
}


async function updateUser(user: User, adminVerification: 'accept' | 'reject' | 'pending') {
  fetchUserLoading.value = true;
  await userRepo.update({
    user_id: user.id,
    admin_verification: adminVerification
  });
  fetchUserLoading.value = false;
  await fetchUser();
}

async function updatePasswordRequest(changePassReq: any, status: 'accept' | 'reject' | 'pending' | 'in_progress') {
  fetchUserLoading.value = true;
  await userRepo.updatePasswordRequest(changePassReq.user_id, status);
  fetchUserLoading.value = false;
  await fetchUser();
}

function hasDocument(user: User) {
  return (user?.image_id || user?.avatar || user?.selfie_photo || user?.selfie_video);
}
</script>

<template>
  <div>
    <!-- Mobile app bar -->
    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()">
        <UIcon name="mynaui:chevron-right" class="h-6 w-6"/>
      </NuxtLink>
      <h1 class="text-xl">مشخصات‌کاربر الکترونیکی</h1>
      <span class="w-6"></span>
    </div>

    <div class="md:mt-0 mt-20">
      <!-- Breadcrumb navigation -->
      <UBreadcrumb
          class="md:block hidden mb-4"
          divider="/"
          :links="[
          { label: 'مشخصات کاربر‌ها', to: '/app/users' },
          { label: 'نمایش مشخصات‌کاربر' },
        ]"
      />

      <!-- Loading state -->
      <div v-if="fetchUserLoading" class="mt-8 md:p-0 p-4">
        <UCard class="rounded-3xl">
          <div class="h-96 flex flex-col justify-center items-center">
            <UButton loading loading-icon="mynaui:spinner-one" variant="link" size="xl"/>
            <p>در حال دریافت اطلاعات مشخصات‌کاربر</p>
          </div>
        </UCard>
      </div>

      <!-- Content display when loading is complete -->
      <div v-else>
        <!-- User information display -->
        <div v-if="user" class="grid grid-cols-12 gap-6 mt-8 h-auto items-start md:m-0 m-4">
          <div class="md:col-span-8 col-span-12 md:order-first order-last" ref="pdfSection">
            <UCard class="rounded-3xl">
              <template #header>
                <div class="flex flex-row justify-between items-center">
                  <img class="h-[32px] hidden md:block" src="/assets/images/brand-logo.svg" alt="پنل مدیریت ابرخودرو"/>
                  <h3 class="font-extrabold text-lg">مشخصات کاربر</h3>
                  <div class="flex flex-row items-center">
                    <span class="text-sm">شناسه یکتا:</span>
                    <span class="text-blue-500">{{ user.id ?? '' }}</span>
                  </div>
                </div>
              </template>

              <!-- User information card -->
              <UCard class="rounded-2xl bg-gray-50">
                <h4 class="text-primary-500 text-lg">اطلاعات کاربر</h4>
                <div class="grid md:grid-cols-3 grid-cols-1">
                  <div class="mt-2">
                    <span class="text-sm font-normal">نام: </span>
                    <span class="text-sm text-gray-500 dark:text-gray-400 font-normal">
                      {{ user?.first_name ?? '---' }}
                    </span>
                  </div>
                  <div class="mt-2">
                    <span class="text-sm font-normal">نام خانوادگی: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">
                      {{ user?.last_name ?? '---' }}
                    </span>
                  </div>
                  <div class="mt-2">
                    <span class="text-sm font-normal">نام پدر: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">
                      {{ user?.father_name ?? '---' }}
                    </span>
                  </div>
                  <div class="mt-2">
                    <span class="text-sm font-normal">شماره موبایل: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400-0">
                      0{{ user?.mobile?.substring(3) }}
                    </span>
                  </div>
                  <div class="mt-2">
                    <span class="text-sm font-normal">کد ملی: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">
                      {{ user?.national_code ?? '---' }}
                    </span>
                  </div>
                  <div class="mt-2">
                    <span class="text-sm font-normal">تاریخ تولد: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">
                      {{ user?.birth_date ?? '---' }}
                    </span>
                  </div>
                </div>
              </UCard>

              <!-- Car inquiry status card -->
              <UCard class="rounded-2xl bg-gray-50 mt-6">
                <h4 class="text-primary-500 text-lg">وضعیت استعلام ها</h4>
                <div class="grid md:grid-cols-2 grid-cols-1">
                  <div class="mt-2 flex items-center justify-start">
                    <span class="text-sm font-normal">شاهکار: </span>
                    <InquiriesInquiryStatusBadge :inquiry="user?.shahkar_inquiry_status"/>
                  </div>
                  <div class="mt-2 flex items-center justify-start">
                    <span class="text-sm font-normal">ثبت احوال: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">
                    <InquiriesInquiryStatusBadge :inquiry="user?.civil_registry_inquiry_status"/>
                    </span>
                  </div>
                </div>
              </UCard>

              <!-- Attached documents card -->
              <UCard class="rounded-2xl bg-gray-50 mt-6">
                <h4 class="text-primary-500 text-lg">اسناد و مدارک کاربر</h4>
                <div class="grid md:grid-cols-2 grid-cols-1 mt-2" v-if="!hasDocument(user)">
                  <span class="text-sm">مدرکی بارگذاری نشده است</span>
                </div>
                <div class="grid grid-cols-3 gap-2 mt-2" v-if="hasDocument(user)">
                  <a class="border-2 p-1" target="_blank" :href="generateProfileImageIdLink(user.image_id)">
                    <p class="text-md text-gray-900 dark:text-white text-center">عکس ثبت احوال</p>
                    <img class="h-auto max-h-96 max-w-full mx-auto"
                         :src="user?.image_id ? generateProfileImageIdLink(user.image_id) : '/images/no-image.png'"
                         alt="image">
                  </a>
                  <a class="border-2 p-1" target="_blank" :href="generateAvatarLink(user.avatar)">
                    <p class="text-md text-gray-900 dark:text-white text-center">عکس پروفایل</p>
                    <img class="h-auto max-h-96 max-w-full mx-auto"
                         :src="user?.avatar ? generateAvatarLink(user.avatar) : '/images/no-image.png'" alt="image">
                  </a>
                  <a class="border-2 p-1" target="_blank" :href="generateImageSelfieLink(user.selfie_photo)">
                    <p class="text-md text-gray-900 dark:text-white text-center">عکس سلفی</p>
                    <img class="h-auto max-h-96 max-w-full mx-auto"
                         :src="user.selfie_photo ? generateImageSelfieLink(user.selfie_photo) : '/images/no-image.png'"
                         alt="image">
                  </a>
                </div>
                <div class="border-2 p-1 mt-4" v-if="user?.selfie_video">
                  <p class="text-md text-gray-900 dark:text-white text-center">ویدیوی سلفی احراز هویت برای ثبت نام</p>
                  <video class="w-full h-96" controls>
                    <source :src="generateVideoSelfieLink(user.selfie_video)" type="video/mp4">
                    مرورگر شمااز ویدیو پشتیبانی نمی کند
                  </video>
                </div>
              </UCard>

              <!-- Change password request card -->
              <UCard class="rounded-2xl bg-gray-50 mt-6" v-if="hasChangePasswordRequest(user)">
                <h4 class="text-primary-500 text-lg">درخواست تغییر رمز عبور</h4>
                <div class="grid md:grid-cols-2 grid-cols-1 mt-2" v-if="!hasChangePasswordRequest(user)">
                  <span class="text-sm">مدرکی بارگذاری نشده است</span>
                </div>

                <div v-if="!fetchUserLoading && hasChangePasswordRequest" class="grid grid-cols-12 gap-4 mt-8">

                  <div v-for="changePassReq in changePasswordRequests " class="md:col-span-6 col-span-12">
                    <UCard class=" rounded-3xl cursor-pointer">
                      <video class="w-full h-96" controls>
                        <source :src="generateVideoSelfieLink(changePassReq.selfie_video)" type="video/mp4">
                        مرورگر شمااز ویدیو پشتیبانی نمی کند
                      </video>


                      <div class="text-sm">
                        <div class="flex justify-between mt-2">
                          <span>تاریخ ایجاد</span>
                          <span class="text-gray-500"
                                style="direction: ltr">{{ timeToAgo(changePassReq?.created_at) }}</span>
                        </div>
                      </div>

                      <div class="text-sm">
                        <div class="flex justify-between mt-2">
                          <span>تاریخ بروزرسانی</span>
                          <span class="text-gray-500"
                                style="direction: ltr">{{ changePassReq?.updated_at ? timeToAgo(changePassReq?.updated_at) : 'هرگز' }}</span>
                        </div>
                      </div>

                      <div class="flex justify-between mt-2">
                        <span class="text-sm">وضعیت</span>
                        <div class="flex">
                          <UserPasswordStatusBadge :password="changePassReq"/>
                        </div>
                      </div>

                      <div v-if="(changePassReq.status === 'in_progress')">
                        <div class="w-full text-center flex gap-2" >
                          <UButton
                              @click="updatePasswordRequest(changePassReq, 'accept')"
                              label="تایید کردن"
                              color="green"
                              :variant="(changePassReq.status === 'accept') ? 'solid' : 'outline'"
                              class="mt-4 py-2 block flex-auto"/>
                          <UButton
                              @click="updatePasswordRequest(changePassReq, 'reject')"
                              label="رد کردن"
                              color="red"
                              :variant="(changePassReq.status === 'accept') ? 'solid' : 'outline'"
                              class="mt-4 py-2 block flex-auto"/>
                        </div>
                      </div>
                      <div v-if="(changePassReq.status === 'accept')">
                        <UAlert
                            color="green"
                            title="تایید شده"
                            class="mt-2"
                            description="این درخواست توسط ادمین تایید شده است."
                        />
                      </div>
                      <div v-if="(changePassReq.status === 'pending')">
                        <UAlert
                            color="orange"
                            title="درانتظار تایید پیامکی"
                            class="mt-2"
                            description="لازم است ابتدا تایید پیامکی توسط کاربر صورت گیرد"
                        />
                      </div>
                      <div v-if="(changePassReq.status === 'reject')">
                        <UAlert
                            color="red"
                            title="رد شده"
                            class="mt-2"
                            description="این درخواست توسط ادمین رد شده است."
                        />
                      </div>
                      <div v-if="(changePassReq.status === null)">
                        <UAlert
                            color="gray"
                            title="درانتظار بررسی"
                            class="mt-2"
                            description="هنوز هیچ فعالیتی بر روی این درخواست صورت نگرفته است"
                        />
                      </div>

                      <template #footer>
                        <div class="flex flex-row justify-between">
                          <div>
                            <span>شناسه درخواست: </span>
                            <span class="text-gray-500">{{ changePassReq.user_id }}</span>
                          </div>
                        </div>
                      </template>
                    </UCard>
                  </div>
                </div>

              </UCard>
            </UCard>
          </div>

          <div class="md:col-span-4 col-span-12 grid grid-cols-1 gap-6">


            <div>
              <UCard class="rounded-3xl">
                <template #header>
                  <h3>وضعیت حساب کاربری</h3>
                </template>
                <UAlert
                    v-if="user?.admin_verification == null"
                    class="rounded-2xl"
                    icon="i-heroicons-information-circle"
                    color="gray"
                    title="نیاز به بررسی"
                    description="این حساب کاربری نیاز به بررسی دارد"
                />
                <UAlert
                    v-if="user?.admin_verification === 'accept'"
                    class="rounded-2xl"
                    icon="i-heroicons-information-circle"
                    color="green"
                    title="حساب فعال"
                    description="این حساب فعال هست"
                />
                <UAlert
                    v-if="user?.admin_verification === 'pending'"
                    class="rounded-2xl"
                    icon="i-heroicons-information-circle"
                    color="orange"
                    title="در دست بررسی"
                    description="این حساب در دست بررسی قرار دارد"
                />
                <UAlert
                    v-if="user?.admin_verification === 'reject'"
                    class="rounded-2xl"
                    icon="i-heroicons-information-circle"
                    color="red"
                    title="رد شده"
                    description="این حساب غیر فعال هست"
                />
                <div class="w-full text-center flex gap-2">
                  <UButton
                      v-if="user?.admin_verification !== 'accept'"
                      @click="updateUser(user, 'accept')"
                      label="تفییر به فعال"
                      color="green"
                      class="mt-4 py-2  block flex-auto"/>
                  <UButton
                      v-if="user?.admin_verification !== 'pending'"
                      @click="updateUser(user, 'pending')"
                      label="تغییر به درحال بررسی"
                      color="amber"
                      class="mt-4 py-2 block flex-auto secondary"/>
                  <UButton
                      v-if="user?.admin_verification !== 'reject'"
                      @click="updateUser(user, 'reject')"
                      label="تفییر به غیرفعال"
                      color="red"
                      class="mt-4 py-2  block flex-auto"/>
                </div>
              </UCard>
            </div>

            <div>
              <UCard class="rounded-3xl">
                <template #header>
                  <h3>استعلام ثبت احوال</h3>
                </template>
                <UAlert
                    class="rounded-2xl"
                    icon="i-heroicons-information-circle"
                    :color="canCreateCivilRegistryInquiry(user) ? 'cyan' : 'orange'"
                    variant="soft"
                    :title="canCreateCivilRegistryInquiry(user) ? 'امکان مجدد استعلام' : 'عدم امکان استعلام'"
                    :description="canCreateCivilRegistryInquiry(user) ? 'دارای کد ملی و تاریخ تولد' : 'فاقد کد ملی و تاریخ تولد'"
                />
                <div class="w-full text-center">
                  <UButton @click="createCivilRegistryInquiry(user)" label="اخذ اطلاعات هویتی"
                           class="mt-4 py-2 px-6 w-full text-center block"
                           :disabled="!canCreateCivilRegistryInquiry(user)"/>
                </div>
              </UCard>
            </div>

            <div>
              <UCard class="rounded-3xl">
                <template #header>
                  <h3>استعلام شاهکار</h3>
                </template>
                <UAlert
                    class="rounded-2xl"
                    icon="i-heroicons-information-circle"
                    :color="canCreateUserShahkarInquiry(user) ? 'cyan' : 'orange'"
                    variant="soft"
                    :title="canCreateUserShahkarInquiry(user) ? 'امکان مجدد استعلام' : 'عدم امکان استعلام'"
                    :description="canCreateUserShahkarInquiry(user) ? 'دارای کد ملی و شماره موبایل' : 'فاقد کد ملی'"
                />
                <div class="w-full text-center">
                  <UButton @click="createUserShahkarInquiry(user)" label="بررسی صحت شماره موبایل"
                           class="mt-4 py-2 px-6 w-full text-center block"
                           :disabled="!canCreateUserShahkarInquiry(user)"/>
                </div>
              </UCard>
            </div>
          </div>
        </div>

        <!-- Error state when user not found -->
        <UCard v-else class="mt-8 flex flex-col">
          <p>خطایی در دریافت مشخصات‌کاربر رخ داد.</p>
          <UButton @click="fetchUser" label="تلاش مجدد" class="mt-4 py-2 px-6" variant="outline"/>
        </UCard>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
