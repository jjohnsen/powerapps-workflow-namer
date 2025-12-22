<script setup lang="ts">
    import { useAppStore, WorkflowCategories, type WorkflowCategoryKey, ModernFlowTriggers } from '@/stores/appStore';
    import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
    import { faFileSignature, faBoltLightning, faTable, faSquarePlus, faFilter, faCircleInfo } from '@fortawesome/free-solid-svg-icons'
import ModerFlowSettings from './ModerFlowSettings.vue';

    const store = useAppStore();

    const setCategory = (categoryKey: WorkflowCategoryKey) => {
        // Siden `workflowCategory` er definert som en Union Type i butikken, 
        // er dette skrive-trygt (type-safe)
        store.workflowCategory = categoryKey;
    };
</script>

<template>
    <label class="label-text font-semibold"><FontAwesomeIcon :icon="faFileSignature" /> What are we naming today?</label>

    <div class="join w-full mt-2">
        <button
            v-for="item,index in WorkflowCategories"
            :key="item.category"
            :disabled="index > 1"
            @click="setCategory(item.category)"
            class="join-item btn flex-1"
            :class="{ 
                    'btn-primary': store.workflowCategory === item.category
                }">
            {{ item.name }}
        </button>
    </div>

    <ModerFlowSettings v-if="store.workflowCategory === 'modern_flow'" />
    
</template>
