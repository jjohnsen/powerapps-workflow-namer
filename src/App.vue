<script setup lang="ts">
  import AppHeader from './components/Header.vue';
  import WorkflowNamer from './components/WorkflowNamer.vue';
  import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
  import { faWandMagicSparkles, faCopy } from '@fortawesome/free-solid-svg-icons';
  import { useAppStore } from './stores/appStore';
  import { ref } from 'vue';

  const store = useAppStore();

  const copySuccess = ref(false);
  const copyToClipboard = () => {
    if (!store.suggestedName) return;
    navigator.clipboard.writeText(store.suggestedName).then(() => {
      copySuccess.value = true;
      setTimeout(() => copySuccess.value = false, 2000);
    });
  };
</script>

<template>
  <div class="min-h-screen p-4 flex flex-col items-center">
    <div class="w-full max-w-4xl card bg-base-100 shadow-xl">
      <AppHeader />

      <div class="p-6 grid grid-cols-1 gap-8">
        <div class="space-y-6">
          <WorkflowNamer />
          <label class="label-text font-semibold">
            <FontAwesomeIcon :icon="faWandMagicSparkles" /> Suggested name:
          </label>
          <div class="card bg-base-200 border border-base-300 shadow-sm p-4 mt-2 relative">
            <pre>{{ store.suggestedName }}</pre>
            <button @click="copyToClipboard" class="absolute top-2 right-2 btn btn-outline" title="Copy to clipboard">
              <FontAwesomeIcon :icon="faCopy" />
            </button>
          </div>
          <div v-if="copySuccess"
            class="mt-4 p-2 bg-green-100 text-green-700 text-center rounded text-sm font-semibold">
            <i class="fas fa-check mr-2"></i> Copied!
          </div>
        </div>
        <div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
