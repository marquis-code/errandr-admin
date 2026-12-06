<template>
  <div class="mx-auto w-full max-w-6xl pb-16">
    <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 class="font-heading text-xl font-extrabold tracking-tight text-gray-900">Hosted stores</h1>
        <p class="mt-1 text-[12px] text-gray-500">Shops that are not onboarded. Their catalogue is listed; the platform pays them through a ninja.</p>
      </div>
      <button class="rounded-xl bg-gray-900 px-4 py-2.5 text-[12px] font-bold text-white" @click="openCreate">New hosted store</button>
    </div>

    <!-- Table, so the state of every store is readable at a glance. -->
    <div class="overflow-hidden rounded-2xl border border-gray-100 bg-white">
      <table class="w-full text-left">
        <thead class="bg-gray-50/80 text-[10px] font-bold uppercase tracking-wider text-gray-500">
          <tr>
            <th class="px-4 py-3">Store</th>
            <th class="px-4 py-3">Category</th>
            <th class="px-4 py-3">Items</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50 text-[12.5px]">
          <tr v-if="loading"><td colspan="5" class="px-4 py-10 text-center text-gray-400">Loading…</td></tr>
          <tr v-else-if="!stores.length"><td colspan="5" class="px-4 py-10 text-center text-gray-400">No hosted stores yet.</td></tr>
          <tr v-for="s in stores" :key="s._id" class="hover:bg-gray-50/50">
            <td class="px-4 py-3">
              <div class="flex items-center gap-3">
                <div class="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                  <img v-if="s.logo" :src="s.logo" class="h-full w-full object-contain" alt="" />
                  <span v-else class="text-[10px] font-bold text-gray-400">{{ (s.storeName || '?')[0] }}</span>
                </div>
                <div class="min-w-0">
                  <p class="truncate font-bold text-gray-900">{{ s.storeName }}</p>
                  <p class="truncate text-[10.5px] text-gray-400">{{ s.subdomain }}</p>
                </div>
              </div>
            </td>
            <td class="px-4 py-3 capitalize text-gray-600">{{ s.category || '—' }}</td>
            <td class="px-4 py-3 font-semibold text-gray-800">{{ s.itemCount || 0 }}</td>
            <td class="px-4 py-3">
              <span class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase" :class="s.isActive === false ? 'bg-gray-100 text-gray-500' : 'bg-emerald-50 text-emerald-700'">
                {{ s.isActive === false ? 'Hidden' : 'Live' }}
              </span>
            </td>
            <td class="px-4 py-3">
              <div class="flex justify-end gap-1.5">
                <button class="rounded-lg border border-gray-200 px-2.5 py-1.5 text-[10.5px] font-bold text-gray-700 hover:bg-gray-50" @click="openEdit(s)">Edit</button>
                <button class="rounded-lg border border-[#FF5C1A]/30 px-2.5 py-1.5 text-[10.5px] font-bold text-[#FF5C1A] hover:bg-orange-50" @click="openCatalogue(s)">Catalogue</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Store modal: details, images and catalogue in one place. -->
    <Teleport to="body">
      <div v-if="modal" class="fixed inset-0 z-[300] flex items-start justify-center overflow-y-auto bg-gray-900/50 p-4 sm:items-center">
        <div class="w-full max-w-3xl rounded-2xl bg-white">
          <div class="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
            <div>
              <p class="text-[13px] font-bold text-gray-900">{{ editing ? 'Edit store' : 'New hosted store' }}</p>
              <p class="text-[10.5px] text-gray-500">{{ catalogueMode ? 'Catalogue — name, price, availability' : 'Store details and images' }}</p>
            </div>
            <button class="grid h-8 w-8 place-items-center rounded-full bg-gray-50 text-gray-500" @click="close">✕</button>
          </div>

          <div class="max-h-[70vh] overflow-y-auto px-5 py-4">
            <template v-if="!catalogueMode">
              <label class="mb-1 block text-[10.5px] font-bold uppercase tracking-wider text-gray-500">Store name</label>
              <input v-model="form.name" placeholder="Item 7 (Go) - Randle" class="mb-3 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-[13px] font-semibold outline-none focus:border-[#FF5C1A]" />

              <div class="mb-3 grid grid-cols-2 gap-2">
                <div>
                  <label class="mb-1 block text-[10.5px] font-bold uppercase tracking-wider text-gray-500">Category</label>
                  <input v-model="form.category" placeholder="food" class="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-[12.5px] outline-none focus:border-[#FF5C1A]" />
                </div>
                <div>
                  <label class="mb-1 block text-[10.5px] font-bold uppercase tracking-wider text-gray-500">Address</label>
                  <input v-model="form.address" placeholder="Randle Avenue, Surulere" class="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-[12.5px] outline-none focus:border-[#FF5C1A]" />
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <p class="mb-1 text-[10.5px] font-bold uppercase tracking-wider text-gray-500">Logo</p>
                  <label class="flex h-24 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-[11px] font-semibold text-gray-400 hover:border-[#FF5C1A]/40">
                    <img v-if="form.logo" :src="form.logo" class="h-full w-full object-contain p-2" alt="" />
                    <span v-else>{{ uploading.logo ? 'Uploading…' : 'Click to upload logo' }}</span>
                    <input type="file" accept="image/*" class="hidden" @change="upload('logo', $event)" />
                  </label>
                </div>
                <div>
                  <p class="mb-1 text-[10.5px] font-bold uppercase tracking-wider text-gray-500">Cover image</p>
                  <label class="flex h-24 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-[11px] font-semibold text-gray-400 hover:border-[#FF5C1A]/40">
                    <img v-if="form.banner" :src="form.banner" class="h-full w-full object-cover" alt="" />
                    <span v-else>{{ uploading.banner ? 'Uploading…' : 'Click to upload cover' }}</span>
                    <input type="file" accept="image/*" class="hidden" @change="upload('banner', $event)" />
                  </label>
                </div>
              </div>
            </template>

            <template v-else>
              <div class="mb-2 flex items-center justify-between">
                <p class="text-[11px] text-gray-500">{{ form.items.length }} items · {{ availableCount }} available</p>
                <button class="rounded-lg border border-gray-200 px-2.5 py-1.5 text-[10.5px] font-bold text-gray-700" @click="addRow">Add item</button>
              </div>
              <datalist id="hosted-groups"><option>Extras</option><option>Shawarma</option><option>Drinks</option><option>Rice</option></datalist>
              <div class="overflow-hidden rounded-xl border border-gray-100">
                <table class="w-full text-left text-[12px]">
                  <thead class="bg-gray-50 text-[9.5px] font-bold uppercase tracking-wider text-gray-500">
                    <tr><th class="px-3 py-2">Item</th><th class="w-16 px-2 py-2">Photo</th><th class="w-24 px-3 py-2">₦ Price</th><th class="w-20 px-3 py-2">Available</th><th class="w-8" /></tr>
                  </thead>
                  <tbody class="divide-y divide-gray-50">
                    <tr v-for="(row, idx) in form.items" :key="idx">
                      <td class="px-2 py-2 align-top">
                        <input v-model="row.name" placeholder="Coleslaw" class="w-full rounded-md border border-transparent px-2 py-1.5 text-[12px] font-semibold outline-none hover:border-gray-200 focus:border-[#FF5C1A]" />
                        <input v-model="row.description" placeholder="1 coleslaw" class="mt-0.5 w-full rounded-md border border-transparent px-2 py-1 text-[10.5px] text-gray-500 outline-none hover:border-gray-200 focus:border-[#FF5C1A]" />
                        <input v-model="row.group" list="hosted-groups" placeholder="Group (Extras, Shawarma, Drinks)" class="mt-0.5 w-full rounded-md border border-transparent px-2 py-1 text-[10px] font-semibold text-[#FF5C1A] outline-none hover:border-gray-200 focus:border-[#FF5C1A]" />
                      </td>
                      <td class="px-2 py-2 align-top">
                        <label class="grid h-12 w-12 cursor-pointer place-items-center overflow-hidden rounded-lg border border-dashed border-gray-200 bg-gray-50 text-[8px] font-bold text-gray-400 hover:border-[#FF5C1A]/50">
                          <img v-if="row.image" :src="row.image" class="h-full w-full object-cover" alt="" />
                          <span v-else>+</span>
                          <input type="file" accept="image/*" class="hidden" @change="uploadRow(idx, $event)" />
                        </label>
                      </td>
                      <td class="px-2 py-2 align-top"><input v-model.number="row.price" type="number" min="0" class="w-full rounded-md border border-transparent px-2 py-1.5 text-[12px] outline-none hover:border-gray-200 focus:border-[#FF5C1A]" /></td>
                      <td class="px-2 py-2 align-top">
                        <button type="button" class="rounded-md px-2 py-1 text-[10px] font-bold" :class="row.available ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'" @click="row.available = !row.available">
                          {{ row.available ? 'Yes' : 'No' }}
                        </button>
                      </td>
                      <td class="px-1 py-2 align-top"><button class="text-gray-300 hover:text-rose-500" @click="form.items.splice(idx, 1)">✕</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </template>
          </div>

          <div class="flex items-center justify-between border-t border-gray-100 px-5 py-3">
            <button v-if="!catalogueMode" class="text-[11px] font-bold text-[#FF5C1A]" @click="catalogueMode = true">Catalogue ({{ form.items.filter((i: any) => i.name).length }} items) →</button>
            <span v-else />
            <div class="flex gap-2">
              <button class="rounded-lg border border-gray-200 px-3 py-2 text-[11.5px] font-bold text-gray-600" @click="close">Cancel</button>
              <button class="rounded-lg bg-[#FF5C1A] px-4 py-2 text-[11.5px] font-bold text-white disabled:opacity-50" :disabled="saving" @click="save">{{ saving ? 'Saving…' : editing ? 'Save changes' : 'Create store' }}</button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { GATEWAY_ENDPOINT_WITH_AUTH as api } from '@/api_factory/axios.config';
import { useCustomToast } from '@/composables/core/useCustomToast';

definePageMeta({ layout: 'admin' });

const toast = useCustomToast();
const stores = ref<any[]>([]);
const loading = ref(true);
const saving = ref(false);
const modal = ref(false);
const editing = ref<any>(null);
const catalogueMode = ref(false);
const uploading = ref({ logo: false, banner: false });

const blank = () => ({ name: '', category: 'food', address: '', logo: '', banner: '', items: [] as any[] });
const form = ref<any>(blank());

const availableCount = computed(() => form.value.items.filter((i: any) => i.available).length);

const load = async () => {
  loading.value = true;
  try {
    const res = await api.get('/vendors/hosted-stores');
    stores.value = (Array.isArray(res?.data) ? res.data : []).filter((v: any) => !v?.diagnostic);
  } catch { stores.value = []; } finally { loading.value = false; }
};

const openCreate = () => { editing.value = null; form.value = blank(); form.value.items = [{ name: '', description: '', price: 0, available: true, image: '', group: '' }]; catalogueMode.value = false; modal.value = true; };

/* The catalogue is loaded whenever the editor opens, so the item count is real before the tab is chosen. */
const loadItems = async (storeId: string) => {
  try {
    const res = await api.get(`/vendors/hosted-stores/${storeId}/items`);
    form.value.items = (res?.data || []).map((i: any) => ({ name: i.name, description: i.description || '', price: i.price, available: i.available, image: i.image || '', group: i.group || '' }));
  } catch { form.value.items = []; }
};

const openEdit = (store: any) => {
  editing.value = store;
  form.value = { name: store.storeName, category: store.category || 'food', address: store.address || '', logo: store.logo || '', banner: store.banner || '', items: [] };
  catalogueMode.value = false;
  modal.value = true;
  loadItems(store._id);
};

const openCatalogue = async (store: any) => {
  openEdit(store);
  catalogueMode.value = true;
};

const close = () => { modal.value = false; };

const addRow = () => form.value.items.push({ name: '', description: '', price: 0, available: true, image: '', group: '' });

const uploadRow = async (idx: number, event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  try {
    const data = new FormData();
    data.append('file', file);
    const res = await api.post('/upload', data, { headers: { 'Content-Type': 'multipart/form-data' } });
    form.value.items[idx].image = res?.data?.url || res?.data?.data?.url || '';
  } catch {
    toast.showToast({ title: 'Upload failed', message: 'Try a smaller image.', toastType: 'error' } as any);
  }
};

const upload = async (field: 'logo' | 'banner', event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  uploading.value[field] = true;
  try {
    const data = new FormData();
    data.append('file', file);
    const res = await api.post('/upload', data, { headers: { 'Content-Type': 'multipart/form-data' } });
    form.value[field] = res?.data?.url || res?.data?.data?.url || '';
  } catch {
    toast.showToast({ title: 'Upload failed', message: 'Try a smaller image.', toastType: 'error' } as any);
  } finally { uploading.value[field] = false; }
};

const save = async () => {
  if (saving.value || !form.value.name) return;
  saving.value = true;
  const items = form.value.items.filter((i: any) => String(i.name || '').trim());
  try {
    if (editing.value) {
      await api.put(`/vendors/hosted-stores/${editing.value._id}`, { name: form.value.name, category: form.value.category, address: form.value.address, logo: form.value.logo, banner: form.value.banner });
      if (catalogueMode.value) await api.put(`/vendors/hosted-stores/${editing.value._id}/items`, { items });
    } else {
      await api.post('/vendors/hosted-stores', { name: form.value.name, category: form.value.category, address: form.value.address, logo: form.value.logo, banner: form.value.banner, items });
    }
    toast.showToast({ title: editing.value ? 'Store updated' : 'Store created', message: `${items.length} items.`, toastType: 'success' } as any);
    modal.value = false;
    await load();
  } catch (e: any) {
    toast.showToast({ title: 'Could not save', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  } finally { saving.value = false; }
};

onMounted(load);
</script>
