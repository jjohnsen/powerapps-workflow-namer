<script setup lang="ts">
    import { useAppStore, WorkflowCategories, type WorkflowCategoryKey, ModernFlowTriggers } from '@/stores/appStore';
    import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
    import { fas } from '@fortawesome/free-solid-svg-icons'

    import entities from "@/assets/entities.json";

    const store = useAppStore();

    const setCategory = (categoryKey: WorkflowCategoryKey) => {
        // Siden `workflowCategory` er definert som en Union Type i butikken, 
        // er dette skrive-trygt (type-safe)
        store.workflowCategory = categoryKey;
    };


</script>

<template>
    <label class="label-text font-semibold"><FontAwesomeIcon :icon="fas.faFileSignature" /> What are we naming today?</label>

    <div class="join w-full mt-2">
        <button
            v-for="item,index in WorkflowCategories"
            :key="item.category"
            :disabled="index > 0"
            @click="setCategory(item.category)"
            class="join-item btn flex-1"
            :class="{ 
                    'btn-primary': store.workflowCategory === item.category
                }">
            {{ item.name }}
        </button>
    </div>
    
    <label class="label-text font-semibold"><FontAwesomeIcon :icon="fas.faBoltLightning" /> Trigger</label>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <button
            v-for="item,index in ModernFlowTriggers"
            :key="index"
            @click="store.modernFlowTriggerName = item.name"
            class="btn"
            :disabled="index > 0"
            :class="{ 
                    'btn-primary': item.name == store.modernFlowTriggerName
                }">
            {{ item.displayName }}
        </button>
        <!-- <button class="btn btn-primary btn-outline"><FontAwesomeIcon :icon="fas.faDatabase" class="text-[#468046]" /> Dataverse</button>
        <button class="btn btn-outline"><FontAwesomeIcon :icon="fas.faClock" /> Schedule</button>
        <button class="btn btn-outline"><FontAwesomeIcon :icon="fas.faHandPointer" />Instant / Child flow</button>
        <button class="btn btn-soft"><FontAwesomeIcon :icon="fas.faGlobe" /> HTTP</button> -->
    </div>


    <label class="label-text font-semibold"><FontAwesomeIcon :icon="fas.faTable" /> Primary entity (Table)</label>
    <div class="w-full mt-2 flex gap-2 items-center">
        <input type="text" class="input grow" placeholder="" list="entities" v-model="store.primaryEntity" />

        <datalist id="entities">
            <option value="Article" label="KbArticle"></option>
                <option v-for="e in entities" :key="e.logicalName" :value="e.displayName" :label="e.logicalName" />
            <!--
            <option value="Article Comment" label="Flexing"></option>
            <option value="Safari"></option>
            <option value="Opera"></option>
            <option value="Edge"></option> -->
        </datalist>

        <button class="btn" @click="store.primaryEntity = 'Global'">Global</button>
    </div>
    
    <label class="label-text font-semibold"><FontAwesomeIcon :icon="fas.faSquarePlus" /> Trigger on</label>
    <div class="w-full mt-2 flex gap-2 items-center">
        <label class="label">
            <input type="checkbox" class="checkbox" value="C" v-model="store.triggerOperations" />
            <span class="label-text text-sm text-gray-700">Create (Added)</span>
        </label>
        <label class="label">
            <input type="checkbox" class="checkbox" value="U" v-model="store.triggerOperations" />
            <span class="label-text text-sm text-gray-700">Update (Modified)</span>
        </label>
        <label class="label">
            <input type="checkbox" class="checkbox" value="D" v-model="store.triggerOperations" />
            <span class="label-text text-sm text-gray-700">Delete</span>
        </label>
        <!--
        <label class="label">
            <input type="checkbox" class="checkbox" value="A" v-model="store.triggerOperations" />
            <span class="label-text text-sm text-gray-700">Assign</span>
        </label>
        -->
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        
        <div>
            <div class="tooltip" >
                <div class="tooltip-content" style="z-index: 10000">
                    <!-- <div class="animate-bounce text-orange-400 -rotate-10 text-2xl font-black">Wow!</div> -->
                    Example: (Start Date, End Date)<br />
                    Example: (Status=Inactive)<br />
                    Example: (Status=New, Assigned To) <br />
                </div>
                <label class="label-text font-semibold"><FontAwesomeIcon :icon="fas.faFilter" /> Column / Row filters</label>
            </div>
            <input 
                type="text" 
                placeholder="Example: Startdate, Status=Active" 
                class="input w-full"
                v-model="store.columnAndRowFilter"
            >
            
            <p class="text-xs text-gray-400 mt-1 italic">
                Dette havner inni parentesen (...)
            </p>
        </div>
        
        <div class="grow">
            <label class="label-text font-semibold"><FontAwesomeIcon :icon="fas.faCircleInfo" /> Short description</label>
            <input 
                type="text" 
                placeholder="Example: Send email to manager" 
                class="input w-full"
                v-model="store.shortDescription"
            >
        </div>
    </div>
<!-- 
    <div class="card bg-base-100 border border-base-300 shadow-sm p-6">
    
    </div> -->

</template>
