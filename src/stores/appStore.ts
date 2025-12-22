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
                name += 'Every()';
            }

            if(columnAndRowFilter.value.trim() !== '') {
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

    return { workflowCategory, modernFlowTriggerName, primaryEntity, triggerOperations, columnAndRowFilter, shortDescription, suggestedName };
});