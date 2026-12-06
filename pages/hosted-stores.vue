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

    <div v-if="creating" class="space-y-2 rounded-2xl border border-gray-200 bg-white p-4">
      <input v-model="form.name" placeholder="Store name (e.g. Item 7 (Go) - Randle)" class="w-full rounded-lg border border-gray-200 px-3 py-2 text-[12.5px] font-semibold outline-none" />
      <div class="grid grid-cols-2 gap-2">
        <input v-model="form.category" placeholder="category (food, drinks…)" class="rounded-lg border border-gray-200 px-3 py-2 text-[12px] outline-none" />
        <input v-model="form.address" placeholder="Address" class="rounded-lg border border-gray-200 px-3 py-2 text-[12px] outline-none" />
      </div>
      <input v-model="form.logo" placeholder="Logo URL (optional)" class="w-full rounded-lg border border-gray-200 px-3 py-2 text-[12px] outline-none" />
      <textarea v-model="form.raw" rows="8" placeholder="One item per line: name | price | available(yes/no)&#10;Coleslaw | 1000 | yes&#10;Sprite | 600 | no"
        class="w-full rounded-lg border border-gray-200 px-3 py-2 font-mono text-[12px] outline-none" />
      <p v-if="editingId" class="text-[10.5px] font-bold text-amber-700">Editing an existing store — the list replaces its catalogue.</p>
      <div class="flex items-center justify-between">
        <p class="text-[10.5px] text-gray-500">{{ parsed.length }} items detected</p>
        <button class="rounded-lg bg-[#FF5C1A] px-3 py-2 text-[11.5px] font-bold text-white disabled:opacity-50" :disabled="saving || !form.name || !parsed.length" @click="save">
          {{ saving ? 'Saving…' : editingId ? 'Save catalogue' : 'Create store' }}
        </button>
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
          <button class="rounded-md border border-gray-200 px-2 py-1 text-[10px] font-bold text-gray-700" @click="editStore(s)">Edit items</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { GATEWAY_ENDPOINT_WITH_AUTH as api } from '@/api_factory/axios.config';
import { useCustomToast } from '@/composables/core/useCustomToast';

const toast = useCustomToast();
const stores = ref<any[]>([]);
const loading = ref(true);
const creating = ref(false);
const saving = ref(false);
const form = ref({ name: '', category: 'food', address: '', logo: '', raw: '' });
const editingId = ref<string | null>(null);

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
    stores.value = res?.data || [];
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
        name: form.value.name, category: form.value.category, address: form.value.address, logo: form.value.logo, items: parsed.value,
      });
      toast.showToast({ title: 'Store created', message: `${parsed.value.length} items added.`, toastType: 'success' } as any);
    }
    form.value = { name: '', category: 'food', address: '', logo: '', raw: '' };
    editingId.value = null;
    creating.value = false;
    await load();
  } catch (e: any) {
    toast.showToast({ title: 'Could not create store', message: e?.response?.data?.message || 'Try again', toastType: 'error' } as any);
  } finally { saving.value = false; }
};

onMounted(load);
</script>
