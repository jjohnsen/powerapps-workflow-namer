<script setup lang="ts">
    import entities from "@/assets/entities.json";
    import { faBoltLightning, faTable, faSquarePlus, faFilter, faCircleInfo } from '@fortawesome/free-solid-svg-icons'
    import { useAppStore, ModernFlowTriggers} from "@/stores/appStore";
    
    const store = useAppStore();
</script>
<template>
    <label class="label-text font-semibold">
        <FontAwesomeIcon :icon="faBoltLightning" /> Trigger
    </label>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        <button v-for="item, index in ModernFlowTriggers" :key="index" @click="store.modernFlowTriggerName = item.name"
            class="btn" :disabled="index > 1" :class="{
                'btn-primary': item.name == store.modernFlowTriggerName
            }">
            {{ item.displayName }}
        </button>
        <!-- <button class="btn btn-primary btn-outline"><FontAwesomeIcon :icon="fas.faDatabase" class="text-[#468046]" /> Dataverse</button>
        <button class="btn btn-outline"><FontAwesomeIcon :icon="fas.faClock" /> Schedule</button>
        <button class="btn btn-outline"><FontAwesomeIcon :icon="fas.faHandPointer" />Instant / Child flow</button>
        <button class="btn btn-soft"><FontAwesomeIcon :icon="fas.faGlobe" /> HTTP</button> -->
    </div>

    <label class="label-text font-semibold">
        <FontAwesomeIcon :icon="faTable" /> Primary entity (Table)
    </label>
    <div class="w-full mt-2 flex gap-2 items-center">
        <input type="text" class="input grow" placeholder="" list="entities" v-model="store.primaryEntity" />

        <datalist id="entities">
            <option v-for="e in entities" :key="e.logicalName" :value="e.displayName" :label="e.logicalName"></option>
        </datalist>

        <div class="tooltip" data-tip="If the flow is not tied to a specific table">
            <button class="btn" @click="store.primaryEntity = 'Global'">Global</button>
        </div>
    </div>

    <label class="label-text font-semibold">
        <FontAwesomeIcon :icon="faSquarePlus" /> Trigger on
    </label>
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
            <div class="tooltip">
                <div class="tooltip-content text-left" style="z-index: 10000">
                    Change or condition that triggers the flow.<br />
                    Examples:<br />
                    Start, Status → Runs when either field change<br />
                    Status=New → Runs when Status becomes New<br />
                    Status=New, Assigned To → Runs when Status becomes New or Assigned To changes
                </div>
                <label class="label-text font-semibold">
                    <FontAwesomeIcon :icon="faFilter" /> Column / Row filters
                </label>
            </div>
            <input type="text" placeholder="Example: Startdate, Status=Active" class="input w-full"
                v-model="store.columnAndRowFilter">
        </div>

        <div class="grow">
            <label class="label-text font-semibold">
                <FontAwesomeIcon :icon="faCircleInfo" /> Short description
            </label>
            <input type="text" placeholder="Example: Send email to manager" class="input w-full"
                v-model="store.shortDescription">
        </div>
    </div>

</template>