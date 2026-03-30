<script setup lang="ts">
    import entities from "@/assets/entities.json";
    import { faBoltLightning, faTable, faSquarePlus, faFilter, faCircleInfo, faClock } from '@fortawesome/free-solid-svg-icons'
    import { useAppStore, ModernFlowTriggers} from "@/stores/appStore";
    
    const store = useAppStore();
    const weekDays = [
        { value: 'mon', label: 'Mon' },
        { value: 'tue', label: 'Tue' },
        { value: 'wed', label: 'Wed' },
        { value: 'thu', label: 'Thu' },
        { value: 'fri', label: 'Fri' },
        { value: 'sat', label: 'Sat' },
        { value: 'sun', label: 'Sun' }
    ];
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

    <div v-if="store.modernFlowTriggerName === 'SubscribeWebhookTrigger'">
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
    </div>

    <div v-else-if="store.modernFlowTriggerName === 'Recurrence'">
        <label class="label-text font-semibold">
            <FontAwesomeIcon :icon="faClock" /> Schedule
        </label>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            <div>
                <label class="label-text font-semibold">
                    Interval
                </label>
                <input type="number" min="1" step="1" class="input w-full" placeholder="Example: 3"
                    v-model="store.schedule.interval">
            </div>
            <div>
                <label class="label-text font-semibold">
                    Frequency
                </label>
                <select class="select w-full" v-model="store.schedule.frequency">
                    <option value="" disabled>Select frequency</option>
                    <option value="second">Second</option>
                    <option value="minute">Minute</option>
                    <option value="hour">Hour</option>
                    <option value="day">Day</option>
                    <option value="week">Week</option>
                    <option value="month">Month</option>
                </select>
            </div>
        </div>

        <div v-if="store.schedule.frequency === 'day' || store.schedule.frequency === 'week'"
            class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            <div>
                <label class="label-text font-semibold">
                    At these hours
                </label>
                <input type="text" class="input w-full" placeholder="Example: 4, 8, 12"
                    v-model="store.schedule.schedule.hours">
            </div>
            <div>
                <label class="label-text font-semibold">
                    At these minutes
                </label>
                <input type="text" class="input w-full" placeholder="Example: 12, 23"
                    v-model="store.schedule.schedule.minutes">
            </div>
        </div>

        <div v-if="store.schedule.frequency === 'week'" class="mt-2">
            <label class="label-text font-semibold">
                On these days
            </label>
            <div class="w-full mt-2 flex flex-wrap gap-3">
                <label v-for="day in weekDays" :key="day.value" class="label">
                    <input type="checkbox" class="checkbox" :value="day.value" v-model="store.schedule.schedule.weekDays" />
                    <span class="label-text text-sm text-gray-700">{{ day.label }}</span>
                </label>
            </div>
        </div>

        <div class="mt-2">
            <label class="label-text font-semibold">
                <FontAwesomeIcon :icon="faCircleInfo" /> Short description
            </label>
            <input type="text" placeholder="Example: Deactivate expired records" class="input w-full"
                v-model="store.shortDescription">
        </div>
    </div>

</template>
