import { defineStore } from "pinia";
import { computed, reactive, ref } from "vue"

/*
Values	Label
0	Workflow
1	Dialog
2	Business Rule
3	Action
4	Business Process Flow
5	Modern Flow
6	Desktop Flow
7	AI Flow
*/

export type WorkflowCategoryKey = 'workflow' | 'business_rule' | 'action' | 'modern_flow';

export interface WorkflowCategoryItem {
    value: number;
    category: WorkflowCategoryKey; // Bruk den typedefinerte nøkkelen
    name: string;
    learnUrl: string;
}

export const WorkflowCategories: Readonly<WorkflowCategoryItem[]> = [
    {
        value: 5,
        category: 'modern_flow',
        name: 'Power Automate',
        learnUrl: 'https://learn.microsoft.com/en-us/power-automate/dataverse/overview'
    },
    {
        value: 0,
        category: 'workflow',
        name: 'Workflow (Classic)',
        learnUrl: 'https://learn.microsoft.com/en-us/power-automate/workflow-processes'
    },
    {
        value: 2,
        category: 'business_rule',
        name: 'Business Rule',
        learnUrl: 'https://learn.microsoft.com/en-us/power-automate/minit/business-rules'
    },
    {
        value: 3,
        category: 'action',
        name: 'Action',
        learnUrl: 'https://learn.microsoft.com/en-us/power-apps/maker/data-platform/actions'
    }
];

export const ModernFlowTriggers = [
    {
        id: "/providers/Microsoft.PowerApps/apis/shared_commondataserviceforapps/apiOperations/SubscribeWebhookTrigger",
        name: "SubscribeWebhookTrigger",
        displayName: "Microsoft Dataverse",
        iconUri: "https://content.powerapps.com/resource/makerx/static/pauto/images/designeroperations/commondataserviceforapps.9549842e.png",
        brandColor: "#088142"
    },
    {
        id: "providers/Microsoft.ProcessSimple/operationGroups/Schedule/operations/Recurrence",
        name: "Recurrence",
        displayName: "Schedule",
        brandColor: "#1F85FF",
        iconUri: "https://content.powerapps.com/resource/makerx/static/pauto/images/designeroperations/datetime.6adce4c8.png",
    },
    {
        id: "providers/Microsoft.ProcessSimple/operationGroups/Http/operations/HttpTrigger",
        name: "HttpTrigger",
        displayName: "HTTP",
        brandColor: "#709727",
        iconUri: "https://content.powerapps.com/resource/makerx/static/pauto/images/designeroperations/http.a0aaded8.png",        
    },
    {
        id: "providers/Microsoft.ProcessSimple/operationGroups/Flow/operations/FlowButton",
        name: "FlowButton",
        displayName: "Manually trigger / Child flow",
        iconUri: "https://content.powerapps.com/resource/makerx/static/pauto/images/designeroperations/button.c0d4736c.png",
        brandColor: "#0066FF"
    }
]


export const useAppStore = defineStore('app', () => {
    const workflowCategory = ref('modern_flow' as WorkflowCategoryKey);
    const modernFlowTriggerName = ref(ModernFlowTriggers[0]?.name);
    const primaryEntity = ref('');
    const triggerOperations = ref<string[]>([]);
    const columnAndRowFilter = ref('');
    const schedule = reactive({
        frequency: '',
        interval: '',
        schedule: {
            weekDays: [] as string[],
            hours: '',
            minutes: ''
        }
    });
    const shortDescription = ref('');

    const suggestedName = computed(() => {
        let name = '';

        //  && triggerOperations.value.length
        if (workflowCategory.value === 'modern_flow' && primaryEntity.value) {
            name += primaryEntity.value;
            name += '|'; 

            if(modernFlowTriggerName.value == 'SubscribeWebhookTrigger') {                
                // Add triggerOperations in correct order C, U, D, A
                const operationsOrder = ['C', 'U', 'D', 'A'];
                name += operationsOrder.filter(op => triggerOperations.value.includes(op)).join('');                
            }
            else if (modernFlowTriggerName.value == 'Recurrence') {
                const normalizeList = (value: string) =>
                    value.split(',').map(item => item.trim()).filter(Boolean);
                const pluralize = (unit: string, count: number) => (count === 1 ? unit : `${unit}s`);
                const parseInterval = () => {
                    const raw = String(schedule.interval ?? '').trim();
                    const parsed = Number(raw);
                    if (!raw || !Number.isFinite(parsed) || !Number.isInteger(parsed) || parsed <= 0) {
                        return null;
                    }
                    return parsed;
                };
                const parseNumberList = (value: string, min: number, max: number) => {
                    const items = normalizeList(value);
                    if (!items.length) return [];
                    const normalized = items.map(item => {
                        if (!/^\d+$/.test(item)) return null;
                        const number = Number(item);
                        if (!Number.isInteger(number) || number < min || number > max) return null;
                        return String(number).padStart(2, '0');
                    });
                    if (normalized.some(item => item === null)) return null;
                    return normalized as string[];
                };
                const parseTimes = () => {
                    const hours = parseNumberList(schedule.schedule.hours, 0, 23);
                    const minutes = parseNumberList(schedule.schedule.minutes, 0, 59);
                    if (hours === null || minutes === null) return null;
                    if (!hours.length && !minutes.length) return [];
                    if (hours.length && minutes.length) {
                        return hours.flatMap(hour => minutes.map(minute => `${hour}:${minute}`));
                    }
                    if (hours.length) {
                        return hours.map(hour => `${hour}:00`);
                    }
                    return minutes.map(minute => `00:${minute}`);
                };
                const orderDays = (days: string[]) => {
                    const dayOrder = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
                    return dayOrder.filter(day => days.includes(day));
                };
                const formatBase = (interval: number, frequency: string, orderedDays: string[]) => {
                    if (interval === 1) {
                        if (frequency === 'week' && orderedDays.length) {
                            return orderedDays.join(',');
                        }
                        return frequency;
                    }
                    return `${interval} ${pluralize(frequency, interval)}`;
                };
                const formatExtras = (frequency: string, orderedDays: string[], times: string[], interval: number) => {
                    const extras: string[] = [];
                    if (times.length) {
                        extras.push(times.join(','));
                    }
                    if (frequency === 'week' && orderedDays.length && interval !== 1) {
                        extras.unshift(orderedDays.join(','));
                    }
                    return extras.length ? `@${extras.join('@')}` : '';
                };

                const interval = parseInterval();
                const frequency = schedule.frequency.trim();
                if (!interval || !frequency) {
                    return '';
                }

                const orderedDays = orderDays(schedule.schedule.weekDays);
                const times = (frequency === 'day' || frequency === 'week') ? parseTimes() : [];
                if (times === null) {
                    return '';
                }

                const base = formatBase(interval, frequency, orderedDays);
                const extras = formatExtras(frequency, orderedDays, times, interval);
                name += `Every(${base}${extras})`;
            }

            if(modernFlowTriggerName.value === 'SubscribeWebhookTrigger' && columnAndRowFilter.value.trim() !== '') {
                name += `(${columnAndRowFilter.value.trim()})`;
            }
            
            if(shortDescription.value.trim() !== '') {
                name += ': ' + shortDescription.value.trim();
            }
        }        

        return name;

    })
    //     const state = reactive({
    //         workflowCategory: 'modern_flow' as WorkflowCategoryKey,
    //     });

    return {
        workflowCategory,
        modernFlowTriggerName,
        primaryEntity,
        triggerOperations,
        columnAndRowFilter,
        schedule,
        shortDescription,
        suggestedName
    };
});
