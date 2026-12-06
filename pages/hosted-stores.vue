<template>
  <div class="mx-auto w-full max-w-5xl space-y-4 pb-24">
    <div class="flex items-end justify-between gap-3">
      <div>
        <h1 class="text-lg font-black text-gray-900">Hosted stores</h1>
        <p class="mt-0.5 text-[11.5px] text-gray-500">Shops that are not onboarded. Their catalogue is listed; the platform pays them through a ninja.</p>
      </div>
      <button class="rounded-lg bg-gray-900 px-3 py-2 text-[11.5px] font-bold text-white" @click="creating = !creating">
        {{ creating ? 'Close' : 'New store' }}
      </button>
    </div>

    <!-- Branding: logo and cover, with a live preview of how it will look in the directory. -->
    <div v-if="brandingId" class="space-y-2 rounded-2xl border border-gray-200 bg-white p-4">
      <p class="text-[12.5px] font-bold text-gray-900">Branding · {{ brandingName }}</p>
      <div class="relative h-24 overflow-hidden rounded-xl bg-gray-100">
        <img v-if="branding.banner" :src="branding.banner" class="h-full w-full object-cover" alt="" />
        <div class="absolute -bottom-4 left-3 grid h-12 w-12 place-items-center overflow-hidden rounded-xl border-2 border-white bg-white">
          <img v-if="branding.logo" :src="branding.logo" class="h-full w-full object-contain" alt="" />
          <span v-else class="text-[10px] font-bold text-gray-400">logo</span>
        </div>
      </div>
      <input v-model="branding.logo" placeholder="Logo URL" class="mt-5 w-full rounded-lg border border-gray-200 px-3 py-2 text-[12px] outline-none" />
      <input v-model="branding.banner" placeholder="Cover image URL" class="w-full rounded-lg border border-gray-200 px-3 py-2 text-[12px] outline-none" />
      <div class="flex justify-end gap-2">
        <button class="rounded-lg border border-gray-200 px-3 py-2 text-[11px] font-bold text-gray-600" @click="brandingId = null">Cancel</button>
        <button class="rounded-lg bg-[#FF5C1A] px-3 py-2 text-[11px] font-bold text-white disabled:opacity-50" :disabled="savingBranding" @click="saveBranding">{{ savingBranding ? 'Saving…' : 'Save branding' }}</button>
      </div>
    </div>

    <div v-if="creating" class="rounded-2xl border border-gray-200 bg-white p-4">
      <!-- Steps, so 40 items and a shop profile are not one intimidating textarea. -->
      <div class="mb-4 flex items-center gap-2">
        <template v-for="(label, idx) in (editingId ? ['Catalogue'] : ['Store', 'Catalogue', 'Review'])" :key="label">
          <div class="flex items-center gap-2">
            <span class="grid h-6 w-6 place-items-center rounded-full text-[10px] font-black"
              :class="step === idx ? 'bg-[#FF5C1A] text-white' : step > idx ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'">{{ idx + 1 }}</span>
            <span class="text-[11px] font-bold" :class="step === idx ? 'text-gray-900' : 'text-gray-400'">{{ label }}</span>
          </div>
          <div v-if="idx < (editingId ? 0 : 2)" class="h-px flex-1 bg-gray-100" />
        </template>
      </div>

      <!-- Step 1: the shop -->
      <div v-if="step === 0 && !editingId" class="space-y-2">
        <input v-model="form.name" placeholder="Store name, e.g. Item 7 (Go) - Randle" class="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-[12.5px] font-semibold outline-none focus:border-[#FF5C1A]" />
        <div class="grid grid-cols-2 gap-2">
          <input v-model="form.category" placeholder="Category (food, drinks)" class="rounded-lg border border-gray-200 px-3 py-2 text-[12px] outline-none focus:border-[#FF5C1A]" />
          <input v-model="form.address" placeholder="Address" class="rounded-lg border border-gray-200 px-3 py-2 text-[12px] outline-none focus:border-[#FF5C1A]" />
        </div>
        <div class="grid grid-cols-2 gap-2">
          <input v-model="form.logo" placeholder="Logo URL (optional)" class="rounded-lg border border-gray-200 px-3 py-2 text-[12px] outline-none focus:border-[#FF5C1A]" />
          <input v-model="form.banner" placeholder="Cover image URL (optional)" class="rounded-lg border border-gray-200 px-3 py-2 text-[12px] outline-none focus:border-[#FF5C1A]" />
        </div>
        <div class="flex justify-end pt-1">
          <button class="rounded-lg bg-gray-900 px-3 py-2 text-[11.5px] font-bold text-white disabled:opacity-50" :disabled="!form.name" @click="step = 1">Next: catalogue</button>
        </div>
      </div>

      <!-- Step 2: the catalogue -->
      <div v-else-if="step === 1 || editingId" class="space-y-2">
        <p v-if="editingId" class="text-[10.5px] font-bold text-amber-700">Editing an existing store — this list replaces its catalogue.</p>
        <textarea v-model="form.raw" rows="10" placeholder="One item per line: name | price | available(yes/no)\nColeslaw | 1000 | yes\nSprite | 600 | no"
          class="w-full rounded-lg border border-gray-200 px-3 py-2 font-mono text-[12px] outline-none focus:border-[#FF5C1A]" />
        <div class="flex items-center justify-between">
          <p class="text-[10.5px] text-gray-500">{{ parsed.length }} items detected</p>
          <div class="flex gap-2">
            <button v-if="!editingId" class="rounded-lg border border-gray-200 px-3 py-2 text-[11.5px] font-bold text-gray-600" @click="step = 0">Back</button>
            <button v-if="!editingId" class="rounded-lg bg-gray-900 px-3 py-2 text-[11.5px] font-bold text-white disabled:opacity-50" :disabled="!parsed.length" @click="step = 2">Review</button>
          </div>
        </div>
      </div>

      <!-- Step 3: review -->
      <div v-else class="space-y-3">
        <div class="rounded-xl bg-gray-50 p-3 text-[12px]">
          <p class="font-bold text-gray-900">{{ form.name }}</p>
          <p class="text-gray-500">{{ form.address || 'No address' }} · {{ form.category }}</p>
          <p class="mt-1 text-gray-600">{{ parsed.length }} items · {{ parsed.filter((i: any) => i.available).length }} available, {{ parsed.filter((i: any) => !i.available).length }} unavailable</p>
          <p class="mt-1 text-[10.5px] text-emerald-700">Store will be listed and payable through a ninja.</p>
        </div>
        <div class="flex justify-between">
          <button class="rounded-lg border border-gray-200 px-3 py-2 text-[11.5px] font-bold text-gray-600" @click="step = 1">Back</button>
          <div class="flex gap-2">
            <button class="rounded-lg border border-gray-200 px-3 py-2 text-[11.5px] font-bold text-gray-600" @click="resetForm">Cancel</button>
            <button class="rounded-lg bg-[#FF5C1A] px-3 py-2 text-[11.5px] font-bold text-white disabled:opacity-50" :disabled="saving" @click="save">{{ saving ? 'Creating…' : 'Create store' }}</button>
          </div>
        </div>
      </div>

      <div v-if="editingId" class="mt-2 flex justify-end gap-2">
        <button class="rounded-lg border border-gray-200 px-3 py-2 text-[11.5px] font-bold text-gray-600" @click="resetForm">Cancel</button>
        <button class="rounded-lg bg-[#FF5C1A] px-3 py-2 text-[11.5px] font-bold text-white disabled:opacity-50" :disabled="saving" @click="save">{{ saving ? 'Saving…' : 'Save catalogue' }}</button>
      </div>
    </div>

    <div v-if="loading" class="rounded-2xl border border-gray-100 bg-white p-8 text-center text-sm text-gray-400">Loading…</div>
    <div v-else class="grid gap-2 sm:grid-cols-2">
      <div v-for="s in stores" :key="s._id" class="rounded-xl border border-gray-100 bg-white p-3">
        <div class="flex items-center justify-between gap-2">
          <p class="truncate text-[13px] font-bold text-gray-900">{{ s.storeName }}</p>
          <span class="rounded-md bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-700">hosted</span>
        </div>
        <p class="truncate text-[11px] text-gray-500">{{ s.address || 'No address' }}</p>
        <div class="mt-1 flex items-center justify-between gap-2">
          <p class="text-[10.5px] text-gray-400">{{ s.itemCount }} items · {{ s.subdomain }}</p>
          <div class="flex gap-1">
            <button class="rounded-md border border-gray-200 px-2 py-1 text-[10px] font-bold text-gray-700" @click="editBranding(s)">Branding</button>
            <button class="rounded-md border border-gray-200 px-2 py-1 text-[10px] font-bold text-gray-700" @click="editStore(s)">Edit items</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

definePageMeta({ layout: 'admin' });
import { GATEWAY_ENDPOINT_WITH_AUTH as api } from '@/api_factory/axios.config';
import { useCustomToast } from '@/composables/core/useCustomToast';

const toast = useCustomToast();
const stores = ref<any[]>([]);
const loading = ref(true);
const creating = ref(false);
const saving = ref(false);
const form = ref({ name: '', category: 'food', address: '', logo: '', banner: '', raw: '' });

const resetForm = () => {
  form.value = { name: '', category: 'food', address: '', logo: '', banner: '', raw: '' };
  editingId.value = null;
  step.value = 0;
  creating.value = false;
};
const editingId = ref<string | null>(null);
const step = ref(0);
const brandingId = ref<string | null>(null);
const brandingName = ref('');
const branding = ref({ logo: '', banner: '' });
const savingBranding = ref(false);

const editBranding = (store: any) => {
  brandingId.value = store._id;
  brandingName.value = store.storeName;
  branding.value = { logo: store.logo || '', banner: store.banner || '' };
};

const saveBranding = async () => {
  if (!brandingId.value || savingBranding.value) return;
  savingBranding.value = true;
  try {
    await api.put(`/vendors/hosted-stores/${brandingId.value}`, { logo: branding.value.logo, banner: branding.value.banner });
    toast.showToast({ title: 'Branding saved', message: 'The storefront will use the new images.', toastType: 'success' } as any);
    brandingId.value = null;
    await load();
  } catch (e: any) {
    toast.showToast({ title: 'Could not save', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  } finally { savingBranding.value = false; }
};

const editStore = async (store: any) => {
  editingId.value = store._id;
  creating.value = true;
  form.value = { name: store.storeName, category: store.category || 'food', address: store.address || '', logo: store.logo || '', raw: '' };
  try {
    const res = await api.get(`/vendors/hosted-stores/${store._id}/items`);
    form.value.raw = (res?.data || []).map((i: any) => `${i.name} | ${i.price} | ${i.available ? 'yes' : 'no'}`).join('\n');
  } catch { /* keep the empty editor */ }
};

const parsed = computed(() => form.value.raw.split('\n').map((line) => {
  const [name, price, available] = line.split('|').map((v) => (v || '').trim());
  return name ? { name, price: Number(price) || 0, available: (available || 'yes').toLowerCase().startsWith('y') } : null;
}).filter(Boolean) as any[]);

const load = async () => {
  loading.value = true;
  try {
    const res = await api.get('/vendors/hosted-stores');
    const list = Array.isArray(res?.data) ? res.data : [];
    if (list.length) {
      stores.value = list;
      return;
    }

    /*
     * Fallback: the dedicated list answered empty. Read the vendor list and keep the hosted ones, so the screen still shows what exists instead of claiming none do.
     */
    // The admin vendor list is the same source the Vendors page uses, so it is known to work for an admin session.
    const all = await api.get('/admin/vendors');
    const raw = all?.data?.vendors || all?.data?.data?.vendors || all?.data || [];
    const list2 = Array.isArray(raw) ? raw : [];
    stores.value = list2
      .filter((v: any) => String(v.fulfillmentMode || '') === 'platform_buys')
      .map((v: any) => ({ ...v, storeName: v.storeName, itemCount: v.itemCount || 0 }));
  } catch { stores.value = []; } finally { loading.value = false; }
};

const save = async () => {
  if (saving.value) return;
  saving.value = true;
  try {
    if (editingId.value) {
      await api.put(`/vendors/hosted-stores/${editingId.value}/items`, { items: parsed.value });
      toast.showToast({ title: 'Catalogue updated', message: `${parsed.value.length} items saved.`, toastType: 'success' } as any);
    } else {
      await api.post('/vendors/hosted-stores', {
        name: form.value.name, category: form.value.category, address: form.value.address, logo: form.value.logo, banner: form.value.banner, items: parsed.value,
      });
      toast.showToast({ title: 'Store created', message: `${parsed.value.length} items added.`, toastType: 'success' } as any);
    }
    resetForm();
    await load();
  } catch (e: any) {
    toast.showToast({ title: 'Could not create store', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  } finally { saving.value = false; }
};

onMounted(load);
</script>
