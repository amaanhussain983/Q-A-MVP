export const CERTIFICATIONS = [
  {
    id: 'az-900',
    code: 'AZ-900',
    title: 'Azure Fundamentals',
    category: 'Cloud',
    description:
      'Foundational knowledge of cloud concepts, core Azure services, security, compliance, and governance.',
    passScore: 70,
    modules: [
      {
        id: 'az-900-m1',
        order: 1,
        title: 'Cloud Concepts',
        shortTitle: 'Cloud Concepts',
        duration: '35 mins',
        summary:
          'Understand cloud computing models, shared responsibility, high availability, scalability, and CapEx vs OpEx.',
        topics: [
          {
            id: 'intro',
            title: 'Intro to Cloud Computing',
            duration: '8 mins',
            videoTitle: 'Cloud Computing Models & Value Proposition',
            videoDuration: '07:45',
            notes: [
              'Cloud computing is the on-demand delivery of compute power, database storage, applications, and other IT resources over the internet with pay-as-you-go pricing.',
              'Instead of buying, owning, and maintaining physical data centers and servers (CapEx), organizations consume technology services on demand as an operational expense (OpEx).',
              'Key benefits include high availability, fault tolerance, elasticity, scalability, and global reach.'
            ],
            keyPoints: [
              'CapEx: Upfront capital expenditure on physical infrastructure.',
              'OpEx: Pay-as-you-go operational spending with no upfront hardware commitment.',
              'Elasticity: Automatic scaling up or down based on real-time demand.'
            ],
            pdfTitle: 'AZ-900_M1_Cloud_Concepts_Study_Guide.pdf',
            pdfSummary: '12-page illustrated guide covering CapEx vs OpEx, cloud economics, and SLA calculations.',
            links: [
              { label: 'Microsoft Learn: Describe cloud computing', url: 'https://learn.microsoft.com/en-us/training/' },
              { label: 'Shared Responsibility Matrix Overview', url: 'https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility' }
            ]
          },
          {
            id: 'shared-resp',
            title: 'Shared Responsibility Model',
            duration: '10 mins',
            videoTitle: 'Who Manages What in IaaS, PaaS, and SaaS',
            videoDuration: '09:15',
            notes: [
              'In an on-premises datacenter, the customer owns and manages everything from physical security to application data.',
              'In IaaS, Microsoft manages physical hardware, datacenter network, and hypervisor; the customer manages the OS, runtime, and applications.',
              'In PaaS, the provider also manages the OS and runtime, leaving application code and data to the customer.',
              'Across ALL cloud models, the customer always retains responsibility for Information & Data, Devices, and Accounts & Identities.'
            ],
            keyPoints: [
              'Data, devices, and identities are ALWAYS the customer responsibility.',
              'IaaS offers maximum OS control; PaaS maximizes developer velocity.',
              'SaaS shifts infrastructure and software maintenance to the provider.'
            ],
            pdfTitle: 'Shared_Responsibility_CheatSheet.pdf',
            pdfSummary: 'Side-by-side matrix comparing On-Prem, IaaS, PaaS, and SaaS ownership.',
            links: [
              { label: 'Azure IaaS vs PaaS vs SaaS Comparison', url: 'https://learn.microsoft.com/en-us/azure/' }
            ]
          },
          {
            id: 'cloud-types',
            title: 'Public, Private & Hybrid Cloud',
            duration: '9 mins',
            videoTitle: 'Deployment Models & Hybrid Architecture',
            videoDuration: '08:30',
            notes: [
              'Public cloud services are owned by a third-party cloud provider and shared across multiple organizations (multi-tenant).',
              'Private cloud is dedicated exclusively to a single organization, hosted either on-premises or in a dedicated datacenter.',
              'Hybrid cloud combines public and private clouds, allowing workloads and data to move across environments (e.g., via Azure Arc or ExpressRoute).'
            ],
            keyPoints: [
              'Public Cloud: Fastest provisioning, zero hardware maintenance.',
              'Private Cloud: Complete control for strict regulatory compliance.',
              'Hybrid Cloud: Best of both worlds for phased migrations.'
            ],
            pdfTitle: 'Cloud_Deployment_Models_Summary.pdf',
            pdfSummary: 'Decision tree for choosing Public, Private, or Hybrid architectures.',
            links: [
              { label: 'Azure Hybrid & Multicloud Overview', url: 'https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/' }
            ]
          },
          {
            id: 'summary',
            title: 'Summary & Exam Tips',
            duration: '8 mins',
            videoTitle: 'Module 1 Key Takeaways & Exam Scenarios',
            videoDuration: '06:20',
            notes: [
              'Review vertical scaling (scaling up CPU/RAM on an existing VM) versus horizontal scaling (adding more VM instances).',
              'Understand disaster recovery vs high availability: HA minimizes downtime during localized failures; DR recovers operations after major regional outages.'
            ],
            keyPoints: [
              'Scale Up = Vertical Scaling; Scale Out = Horizontal Scaling.',
              'Consumption-based pricing means you pay only for resources used.',
              'Pass threshold for this module assessment is 70%.'
            ],
            pdfTitle: 'Module1_Quick_Revision.pdf',
            pdfSummary: '20 flashcards and scenario definitions for AZ-900 Cloud Concepts.',
            links: []
          }
        ],
        questions: [
          {
            id: 'az900-m1-q1',
            question: 'Which cloud responsibility always remains with the customer regardless of whether IaaS, PaaS, or SaaS is used?',
            options: [
              'Physical datacenter security',
              'Operating system patching',
              'Data, endpoints, and user identities',
              'Hypervisor maintenance'
            ],
            correctIndex: 2,
            explanation:
              'Under the Shared Responsibility Model, customers are always accountable for their own data, devices/endpoints, and user accounts/identities across IaaS, PaaS, and SaaS.'
          },
          {
            id: 'az900-m1-q2',
            question: 'Paying a monthly subscription based on actual compute hours consumed instead of buying servers upfront represents which financial model?',
            options: [
              'Capital Expenditure (CapEx)',
              'Operational Expenditure (OpEx)',
              'Fixed Asset Depreciation',
              'Reserved Hardware Leasing'
            ],
            correctIndex: 1,
            explanation:
              'Operational Expenditure (OpEx) involves spending money on services or products as needed over time with pay-as-you-go billing.'
          },
          {
            id: 'az900-m1-q3',
            question: 'Which cloud characteristic describes the ability to automatically add or remove compute resources in response to traffic spikes?',
            options: [
              'Elasticity',
              'Data Sovereignty',
              'Immutability',
              'Colocation'
            ],
            correctIndex: 0,
            explanation:
              'Elasticity enables cloud systems to automatically scale resources up/out during peak demand and scale down/in when demand drops.'
          },
          {
            id: 'az900-m1-q4',
            question: 'A company keeps sensitive legacy databases on-premises while running customer-facing web apps in Azure. Which cloud model is this?',
            options: [
              'Public Cloud',
              'Private Cloud',
              'Hybrid Cloud',
              'Community Cloud'
            ],
            correctIndex: 2,
            explanation:
              'A hybrid cloud combines on-premises private infrastructure with public cloud resources connected over a network.'
          },
          {
            id: 'az900-m1-q5',
            question: 'Which service model gives developers a managed runtime to deploy code without managing the underlying OS or patches?',
            options: [
              'Infrastructure as a Service (IaaS)',
              'Platform as a Service (PaaS)',
              'Bare Metal Hosting',
              'On-Premises Virtualization'
            ],
            correctIndex: 1,
            explanation:
              'PaaS provides a managed application platform and OS runtime so developers can focus purely on code and data.'
          }
        ]
      },
      {
        id: 'az-900-m2',
        order: 2,
        title: 'Azure Services',
        shortTitle: 'Azure Services',
        duration: '45 mins',
        summary:
          'Explore Azure regions, availability zones, compute options, storage tiers, and virtual networking fundamentals.',
        topics: [
          {
            id: 'intro',
            title: 'Intro to Azure Architecture',
            duration: '8 mins',
            videoTitle: 'Regions, Region Pairs & Availability Zones',
            videoDuration: '08:10',
            notes: [
              'Azure organizes global infrastructure into Regions, each containing one or more datacenters connected by low-latency networks.',
              'Availability Zones are physically separate datacenters within an Azure region, each with independent power, cooling, and networking.',
              'Most Azure regions are paired with another region at least 300 miles away within the same geography for disaster recovery.'
            ],
            keyPoints: [
              'Availability Zones protect against datacenter-level failures (99.99% VM SLA).',
              'Resource Groups act as logical containers for managing lifecycle and RBAC.',
              'Subscriptions provide billing and access boundaries.'
            ],
            pdfTitle: 'Azure_Global_Infrastructure_Guide.pdf',
            pdfSummary: 'Diagram of Management Groups -> Subscriptions -> Resource Groups -> Resources.',
            links: [
              { label: 'Azure Regions & Availability Zones', url: 'https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview' }
            ]
          },
          {
            id: 'compute',
            title: 'Compute',
            duration: '12 mins',
            videoTitle: 'Azure VMs, App Service, Containers & Functions',
            videoDuration: '11:20',
            notes: [
              'Azure Virtual Machines (IaaS) provide full OS control and custom software installation.',
              'Azure App Service (PaaS) hosts web applications, REST APIs, and mobile backends without managing underlying infrastructure.',
              'Azure Functions enables serverless, event-driven execution where you pay only for execution duration.',
              'Azure Kubernetes Service (AKS) and Azure Container Instances (ACI) run containerized workloads.'
            ],
            keyPoints: [
              'App Service: Fully managed PaaS for HTTP web apps.',
              'Azure Functions: Serverless compute triggered by events.',
              'VM Scale Sets: Automatically deploy identical load-balanced VMs.'
            ],
            pdfTitle: 'Azure_Compute_Decision_Matrix.pdf',
            pdfSummary: 'Flowchart comparing VMs, App Service, ACI, AKS, and Azure Functions.',
            links: [
              { label: 'Choose an Azure compute service', url: 'https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree' }
            ]
          },
          {
            id: 'storage',
            title: 'Storage',
            duration: '10 mins',
            videoTitle: 'Blob Storage, Files, Queues & Access Tiers',
            videoDuration: '09:40',
            notes: [
              'Azure Blob Storage stores massive amounts of unstructured object data such as images, logs, and backups.',
              'Blob access tiers optimize cost: Hot (frequent access), Cool (min 30 days), Cold (min 90 days), and Archive (offline, min 180 days, hours to rehydrate).',
              'Redundancy options include LRS (3 copies in one datacenter), ZRS (across 3 Availability Zones), and GRS (replicated to paired region).'
            ],
            keyPoints: [
              'Archive tier offers lowest storage cost but highest retrieval latency.',
              'Azure Files provides managed SMB/NFS file shares.',
              'GRS protects against an entire regional outage.'
            ],
            pdfTitle: 'Azure_Storage_Redundancy_And_Tiers.pdf',
            pdfSummary: 'Comparison of LRS, ZRS, GRS, and GZRS durability guarantees.',
            links: []
          },
          {
            id: 'networking',
            title: 'Networking',
            duration: '9 mins',
            videoTitle: 'Virtual Networks, Subnets, VPN & ExpressRoute',
            videoDuration: '08:50',
            notes: [
              'Azure Virtual Network (VNet) enables Azure resources to communicate privately with each other, the internet, and on-premises networks.',
              'Network Security Groups (NSGs) filter inbound and outbound traffic using 5-tuple rules.',
              'Azure ExpressRoute establishes a dedicated private fiber connection between on-premises datacenters and Azure, bypassing the public internet.'
            ],
            keyPoints: [
              'VNet Peering connects two VNets privately over the Microsoft backbone.',
              'VPN Gateway encrypts traffic over the public internet.',
              'ExpressRoute provides private, predictable low-latency connectivity.'
            ],
            pdfTitle: 'Azure_Networking_Fundamentals.pdf',
            pdfSummary: 'Reference topologies for Hub-and-Spoke VNets and hybrid connectivity.',
            links: []
          },
          {
            id: 'summary',
            title: 'Summary',
            duration: '6 mins',
            videoTitle: 'Module 2 Architecture Recap',
            videoDuration: '05:45',
            notes: [
              'Map workloads to the right service: App Service for PaaS web hosting, Blob Archive for long-term compliance backups, ExpressRoute for private dedicated links.',
              'Verify you understand Resource Groups (logical containers; cannot be nested).'
            ],
            keyPoints: [
              'Every Azure resource must belong to exactly one Resource Group.',
              'App Service eliminates OS patching while supporting custom domains and auto-scaling.'
            ],
            pdfTitle: 'Module2_Summary_Cards.pdf',
            pdfSummary: 'Quick review sheet before taking the Module 2 assessment.',
            links: []
          }
        ],
        questions: [
          {
            id: 'az900-m2-q1',
            question: 'Which Azure service hosts web apps and REST APIs without requiring you to manage underlying virtual machine infrastructure?',
            options: [
              'Azure App Service',
              'Azure Blob Storage',
              'Azure Key Vault',
              'Azure Monitor'
            ],
            correctIndex: 0,
            explanation:
              'Azure App Service is a fully managed PaaS offering for building, deploying, and scaling web applications without maintaining infrastructure.'
          },
          {
            id: 'az900-m2-q2',
            question: 'What is a logical container in Azure used to group related resources for lifecycle management and access control?',
            options: [
              'Availability Set',
              'Resource Group',
              'Virtual Network',
              'Storage Account'
            ],
            correctIndex: 1,
            explanation:
              'A Resource Group is a logical container that holds related Azure resources; deleting a resource group deletes all resources inside it.'
          },
          {
            id: 'az900-m2-q3',
            question: 'Which Azure compute option provides a 99.99% VM uptime SLA by deploying instances across physically separate datacenters in a region?',
            options: [
              'Single VM with Premium SSD',
              'Availability Zones',
              'Local Redundant Storage',
              'Azure Bastion'
            ],
            correctIndex: 1,
            explanation:
              'Deploying VMs across two or more Availability Zones in the same region provides a 99.99% SLA with independent power, cooling, and networking.'
          },
          {
            id: 'az900-m2-q4',
            question: 'Which Azure Blob Storage tier offers the lowest storage cost for long-term compliance backups that are rarely accessed?',
            options: [
              'Hot tier',
              'Cool tier',
              'Archive tier',
              'Premium tier'
            ],
            correctIndex: 2,
            explanation:
              'The Archive tier is an offline tier offering the lowest storage price for data kept at least 180 days that can tolerate hours of rehydration latency.'
          },
          {
            id: 'az900-m2-q5',
            question: 'Which connectivity service creates a private, dedicated connection between an on-premises network and Azure without traversing the public internet?',
            options: [
              'Azure VPN Gateway',
              'Azure ExpressRoute',
              'Azure Front Door',
              'Azure DNS'
            ],
            correctIndex: 1,
            explanation:
              'Azure ExpressRoute extends on-premises networks into the Microsoft cloud over a private connection facilitated by a connectivity provider.'
          }
        ]
      },
      {
        id: 'az-900-m3',
        order: 3,
        title: 'Security & Compliance',
        shortTitle: 'Security',
        duration: '40 mins',
        summary:
          'Learn Microsoft Entra ID, Zero Trust, Multi-Factor Authentication, RBAC, Key Vault, and Defense in Depth.',
        topics: [
          {
            id: 'identity',
            title: 'Identity & Microsoft Entra ID',
            duration: '12 mins',
            videoTitle: 'Authentication, MFA, SSO & Conditional Access',
            videoDuration: '10:30',
            notes: [
              'Microsoft Entra ID (formerly Azure AD) is Microsoft’s cloud-based identity and access management service.',
              'Single Sign-On (SSO) allows users to authenticate once and access multiple applications.',
              'Multi-Factor Authentication (MFA) requires two or more verification elements (something you know, have, or are).'
            ],
            keyPoints: [
              'Authentication verifies who you are; Authorization determines what you can access.',
              'Conditional Access evaluates signals like location, device compliance, and risk before granting access.'
            ],
            pdfTitle: 'Entra_ID_And_Zero_Trust.pdf',
            pdfSummary: 'Overview of Zero Trust principles: Verify explicitly, least privilege, assume breach.',
            links: []
          },
          {
            id: 'rbac',
            title: 'RBAC & Defense in Depth',
            duration: '14 mins',
            videoTitle: 'Role-Based Access Control & Layered Security',
            videoDuration: '11:10',
            notes: [
              'Azure Role-Based Access Control (RBAC) grants fine-grained permissions (Owner, Contributor, Reader) at Management Group, Subscription, Resource Group, or Resource scope.',
              'Defense in Depth applies seven security layers: Physical, Identity & Access, Perimeter, Network, Compute, Application, and Data.',
              'Azure Key Vault securely stores cryptographic keys, API secrets, and TLS certificates.'
            ],
            keyPoints: [
              'Contributor can manage resources but cannot grant access to others.',
              'Azure DDoS Protection safeguards public endpoints from volumetric attacks.',
              'Microsoft Defender for Cloud provides unified security posture management (Secure Score).'
            ],
            pdfTitle: 'Azure_Security_Layers_Reference.pdf',
            pdfSummary: 'RBAC built-in roles comparison and Defense in Depth checklist.',
            links: []
          },
          {
            id: 'summary',
            title: 'Compliance Summary',
            duration: '14 mins',
            videoTitle: 'Service Trust Portal & Compliance Manager',
            videoDuration: '07:55',
            notes: [
              'Microsoft Purview and the Service Trust Portal provide audit reports, ISO/SOC compliance attestations, and data governance tools.'
            ],
            keyPoints: [
              'Always apply the principle of least privilege.',
              'Store secrets in Azure Key Vault instead of application config files.'
            ],
            pdfTitle: 'Module3_Security_Revision.pdf',
            pdfSummary: 'Key exam definitions for Entra ID, Key Vault, NSG, and Defender.',
            links: []
          }
        ],
        questions: [
          {
            id: 'az900-m3-q1',
            question: 'Which Azure service securely stores application secrets, connection strings, encryption keys, and SSL certificates?',
            options: [
              'Azure Storage Queue',
              'Azure Key Vault',
              'Azure Monitor',
              'Azure Bastion'
            ],
            correctIndex: 1,
            explanation:
              'Azure Key Vault safeguards cryptographic keys, secrets, and certificates with hardware security module (HSM) backing and audit logging.'
          },
          {
            id: 'az900-m3-q2',
            question: 'Which built-in Azure RBAC role allows creating and managing all resource types but prevents granting access to other users?',
            options: [
              'Owner',
              'Contributor',
              'Reader',
              'User Access Administrator'
            ],
            correctIndex: 1,
            explanation:
              'The Contributor role grants full management access to resources, except the ability to assign RBAC roles to others (which requires Owner or User Access Administrator).'
          },
          {
            id: 'az900-m3-q3',
            question: 'Which Zero Trust principle states that every access request must be authenticated and authorized using all available signals?',
            options: [
              'Trust by network location',
              'Verify explicitly',
              'Perimeter-only defense',
              'Static credential caching'
            ],
            correctIndex: 1,
            explanation:
              'Zero Trust rests on three principles: Verify explicitly, Use least privilege access, and Assume breach.'
          },
          {
            id: 'az900-m3-q4',
            question: 'Which Microsoft Entra ID feature blocks sign-ins from unapproved countries unless the user completes MFA on a compliant device?',
            options: [
              'Azure Policy',
              'Conditional Access',
              'Resource Locks',
              'Azure Advisor'
            ],
            correctIndex: 1,
            explanation:
              'Conditional Access evaluates real-time signals such as user, location, and device state to enforce MFA or block access.'
          },
          {
            id: 'az900-m3-q5',
            question: 'Which tool provides a Security Posture Score and actionable threat recommendations across Azure and hybrid workloads?',
            options: [
              'Microsoft Defender for Cloud',
              'Azure Pricing Calculator',
              'Azure DNS',
              'Azure Blueprints'
            ],
            correctIndex: 0,
            explanation:
              'Microsoft Defender for Cloud assesses cloud security posture via Secure Score and detects threats across workloads.'
          }
        ]
      },
      {
        id: 'az-900-m4',
        order: 4,
        title: 'Azure Governance',
        shortTitle: 'Governance',
        duration: '35 mins',
        summary:
          'Master Azure Policy, Resource Locks, Tags, Cost Management, Azure Monitor, and Service Health.',
        topics: [
          {
            id: 'cost',
            title: 'Cost Management & Calculators',
            duration: '10 mins',
            videoTitle: 'Pricing Calculator, TCO & Budgets',
            videoDuration: '08:40',
            notes: [
              'The Azure Pricing Calculator estimates monthly costs for planned Azure architectures before deployment.',
              'The Total Cost of Ownership (TCO) Calculator compares running workloads on-premises versus migrating to Azure.',
              'Azure Cost Management + Billing tracks actual spend, sets budget alerts, and identifies idle resources.'
            ],
            keyPoints: [
              'Pricing Calculator = New Azure workloads; TCO Calculator = On-prem migration savings.',
              'Reserved Instances (1- or 3-year) reduce VM costs by up to 72%.'
            ],
            pdfTitle: 'Azure_Cost_Optimization_Guide.pdf',
            pdfSummary: 'Factors affecting cost: resource type, consumption tier, region, and outbound bandwidth.',
            links: []
          },
          {
            id: 'policy-locks',
            title: 'Azure Policy, Locks & Tags',
            duration: '12 mins',
            videoTitle: 'Enforcing Compliance with Policies & Resource Locks',
            videoDuration: '10:05',
            notes: [
              'Azure Policy enforces organizational standards (such as restricting deployments to approved regions or VM SKUs) and assesses compliance.',
              'Resource Locks (CanNotDelete and ReadOnly) prevent accidental modification or deletion even by Owners.',
              'Resource Tags (key-value pairs like CostCenter: Finance) organize billing and operations; tags are NOT inherited automatically unless enforced via Azure Policy.'
            ],
            keyPoints: [
              'RBAC controls WHO can act; Azure Policy controls WHAT resources can be configured.',
              'CanNotDelete lock allows updates but blocks deletion.'
            ],
            pdfTitle: 'Governance_Controls_CheatSheet.pdf',
            pdfSummary: 'Comparison of RBAC vs Azure Policy vs Resource Locks.',
            links: []
          },
          {
            id: 'monitoring',
            title: 'Monitoring & Advisor',
            duration: '13 mins',
            videoTitle: 'Azure Monitor, Service Health & Azure Advisor',
            videoDuration: '09:30',
            notes: [
              'Azure Monitor collects metrics and logs across applications, infrastructure, and platform services.',
              'Azure Advisor analyzes resource telemetry and recommends improvements across Reliability, Security, Performance, Operational Excellence, and Cost.',
              'Azure Service Health provides personalized alerts about outages and planned maintenance affecting your subscriptions.'
            ],
            keyPoints: [
              'Azure Status = Global view; Service Health = Personalized subscription view.',
              'Azure Monitor Application Insights traces live web application performance.'
            ],
            pdfTitle: 'Module4_Governance_Summary.pdf',
            pdfSummary: 'Final AZ-900 governance and monitoring recap.',
            links: []
          }
        ],
        questions: [
          {
            id: 'az900-m4-q1',
            question: 'Which governance feature prevents an Owner from accidentally deleting a critical production database?',
            options: [
              'Resource Tag',
              'CanNotDelete Resource Lock',
              'Azure Advisor',
              'TCO Calculator'
            ],
            correctIndex: 1,
            explanation:
              'A CanNotDelete resource lock allows authorized users to read and modify a resource, but blocks deletion until the lock is explicitly removed.'
          },
          {
            id: 'az900-m4-q2',
            question: 'Which service should an architect use to restrict developers to deploying resources only in East US and West Europe?',
            options: [
              'Azure Policy',
              'Azure Key Vault',
              'Azure Monitor',
              'Microsoft Entra Connect'
            ],
            correctIndex: 0,
            explanation:
              'Azure Policy evaluates and enforces organizational rules such as allowed locations, permitted VM sizes, and mandatory tags.'
          },
          {
            id: 'az900-m4-q3',
            question: 'Which tool compares the cost of maintaining an existing on-premises datacenter against migrating those workloads to Azure?',
            options: [
              'Azure Pricing Calculator',
              'Total Cost of Ownership (TCO) Calculator',
              'Azure Service Health',
              'Azure Resource Graph'
            ],
            correctIndex: 1,
            explanation:
              'The TCO Calculator estimates potential cost savings when migrating existing on-premises servers, storage, and networking to Azure.'
          },
          {
            id: 'az900-m4-q4',
            question: 'Which free Azure service gives personalized recommendations for cost savings, high availability, and performance optimization?',
            options: [
              'Azure Advisor',
              'Azure Bastion',
              'Azure ExpressRoute',
              'Azure DevTest Labs'
            ],
            correctIndex: 0,
            explanation:
              'Azure Advisor inspects active resource configurations and telemetry to suggest best-practice optimizations across five Well-Architected pillars.'
          },
          {
            id: 'az900-m4-q5',
            question: 'Which statement accurately describes Azure Resource Tags?',
            options: [
              'Tags automatically restrict user permissions on a resource.',
              'Tags are inherited automatically by child resources without policy configuration.',
              'Tags are metadata key-value pairs useful for chargeback reporting and cost allocation.',
              'Each resource can have at most 3 tags.'
            ],
            correctIndex: 2,
            explanation:
              'Tags are key-value metadata pairs used to organize resources for billing chargeback and automation; they are not inherited by default.'
          }
        ]
      }
    ]
  },
  {
    id: 'az-104',
    code: 'AZ-104',
    title: 'Azure Administrator',
    category: 'Cloud',
    description:
      'Manage Azure identities, governance, storage accounts, virtual networking, and monitoring in production.',
    passScore: 70,
    modules: [
      {
        id: 'az-104-m1',
        order: 1,
        title: 'Identities & Governance',
        shortTitle: 'Identity & RBAC',
        duration: '50 mins',
        summary: 'Configure Microsoft Entra users, groups, custom RBAC roles, and subscription policies.',
        topics: [
          {
            id: 'entra-admin',
            title: 'Entra ID Users, Groups & Custom RBAC',
            duration: '20 mins',
            videoTitle: 'Managing RBAC Inheritance & Custom Roles',
            videoDuration: '14:20',
            notes: [
              'RBAC permissions are additive across Management Groups, Subscriptions, Resource Groups, and Resources.',
              'Custom RBAC roles use JSON definitions with Actions, NotActions, DataActions, and AssignableScopes.'
            ],
            keyPoints: [
              'Deny assignments override allow assignments.',
              'Dynamic groups automate membership based on user attributes.'
            ],
            pdfTitle: 'AZ-104_Identity_Workbook.pdf',
            pdfSummary: 'Hands-on custom RBAC JSON lab examples.',
            links: []
          }
        ],
        questions: [
          {
            id: 'az104-m1-q1',
            question: 'In a custom Azure RBAC JSON definition, which property specifies management-plane operations explicitly excluded from an allow list?',
            options: ['NotActions', 'DataActions', 'AssignableScopes', 'DenyConditions'],
            correctIndex: 0,
            explanation: 'NotActions subtracts specific management operations from the Actions wildcard list.'
          },
          {
            id: 'az104-m1-q2',
            question: 'At which scope can an Azure Policy definition be assigned to govern multiple subscriptions at once?',
            options: ['Resource Group', 'Virtual Network', 'Management Group', 'Availability Set'],
            correctIndex: 2,
            explanation: 'Management Groups sit above subscriptions and inherit policies and RBAC to all child subscriptions.'
          },
          {
            id: 'az104-m1-q3',
            question: 'Which Microsoft Entra ID feature automatically assigns group membership when a user’s department attribute changes to "Engineering"?',
            options: ['Static Security Group', 'Dynamic Group Rule', 'Access Package', 'Administrative Unit'],
            correctIndex: 1,
            explanation: 'Dynamic membership rules evaluate user or device attributes automatically.'
          }
        ]
      },
      {
        id: 'az-104-m2',
        order: 2,
        title: 'Storage Administration',
        shortTitle: 'Storage',
        duration: '45 mins',
        summary: 'Configure SAS tokens, lifecycle management rules, Azure Files sync, and encryption scopes.',
        topics: [
          {
            id: 'sas-lifecycle',
            title: 'SAS Tokens & Lifecycle Rules',
            duration: '15 mins',
            videoTitle: 'Securing Storage with User Delegation SAS',
            videoDuration: '12:00',
            notes: [
              'User delegation SAS tokens are signed with Microsoft Entra credentials rather than account keys, providing superior security.',
              'Lifecycle management policies automatically transition blobs from Hot to Cool or Archive after specified idle days.'
            ],
            keyPoints: [
              'Prefer User Delegation SAS over Account SAS.',
              'Stored Access Policies allow revoking service SAS tokens without rotating account keys.'
            ],
            pdfTitle: 'AZ-104_Storage_Security.pdf',
            pdfSummary: 'SAS types and AzCopy migration flags.',
            links: []
          }
        ],
        questions: [
          {
            id: 'az104-m2-q1',
            question: 'Which SAS type is secured using Microsoft Entra ID credentials instead of the storage account access key?',
            options: ['Account SAS', 'User Delegation SAS', 'Service SAS', 'Static Key SAS'],
            correctIndex: 1,
            explanation: 'User Delegation SAS uses Entra ID tokens and is recommended by Microsoft for blob and container access.'
          },
          {
            id: 'az104-m2-q2',
            question: 'Which mechanism allows revoking an already issued Service SAS without rotating storage account keys?',
            options: ['Stored Access Policy', 'Lifecycle Rule', 'CORS Rule', 'Soft Delete'],
            correctIndex: 0,
            explanation: 'Modifying or deleting a Stored Access Policy immediately invalidates all Service SAS tokens linked to it.'
          }
        ]
      },
      {
        id: 'az-104-m3',
        order: 3,
        title: 'Virtual Networking',
        shortTitle: 'Networking',
        duration: '50 mins',
        summary: 'Implement VNet peering, NSGs, Azure Load Balancer, Application Gateway, and Private Endpoints.',
        topics: [
          {
            id: 'vnet-peering',
            title: 'VNet Peering & Load Balancing',
            duration: '20 mins',
            videoTitle: 'L4 Load Balancer vs L7 Application Gateway',
            videoDuration: '13:15',
            notes: [
              'VNet peering is non-transitive by default; use a hub-and-spoke topology with Azure Firewall or NVA for transitive routing.',
              'Azure Load Balancer operates at Layer 4 (TCP/UDP), whereas Application Gateway operates at Layer 7 (HTTP/HTTPS) with WAF and URL path routing.'
            ],
            keyPoints: [
              'Peered VNets must have non-overlapping CIDR address spaces.',
              'Private Link exposes PaaS services via a private IP inside your VNet.'
            ],
            pdfTitle: 'AZ-104_Networking_Patterns.pdf',
            pdfSummary: 'Hub-and-spoke routing and NSG evaluation order.',
            links: []
          }
        ],
        questions: [
          {
            id: 'az104-m3-q1',
            question: 'Which Azure load balancing service supports HTTP URL path-based routing and Web Application Firewall (WAF)?',
            options: ['Azure Load Balancer', 'Azure Application Gateway', 'Azure Traffic Manager', 'Azure NAT Gateway'],
            correctIndex: 1,
            explanation: 'Application Gateway is a Layer 7 regional HTTP load balancer with path-based routing, SSL termination, and WAF.'
          },
          {
            id: 'az104-m3-q2',
            question: 'What prerequisite must be met before peering two Azure Virtual Networks?',
            options: [
              'Both VNets must reside in the same region',
              'Their IP address spaces must not overlap',
              'Both must share an ExpressRoute circuit',
              'Both must use identical DNS suffixes'
            ],
            correctIndex: 1,
            explanation: 'Global VNet peering supports cross-region peering, but CIDR address spaces between peered VNets cannot overlap.'
          }
        ]
      },
      {
        id: 'az-104-m4',
        order: 4,
        title: 'Backup & Monitoring',
        shortTitle: 'Monitoring',
        duration: '40 mins',
        summary: 'Configure Recovery Services vaults, Azure Monitor alerts, Log Analytics KQL queries, and Network Watcher.',
        topics: [
          {
            id: 'backup-kql',
            title: 'Backup Vaults & Log Analytics',
            duration: '15 mins',
            videoTitle: 'Writing KQL Queries & Action Groups',
            videoDuration: '10:50',
            notes: [
              'Azure Monitor Alerts trigger Action Groups (Email, SMS, Webhook, Logic App) when metric thresholds or log conditions fire.',
              'Recovery Services Vaults protect VMs, SQL databases, and Azure File shares with soft-delete retention.'
            ],
            keyPoints: [
              'Action Groups are reusable across multiple alert rules.',
              'Network Watcher IP Flow Verify diagnoses NSG rule blocks.'
            ],
            pdfTitle: 'AZ-104_Monitoring_KQL.pdf',
            pdfSummary: 'Common KQL operators: where, summarize, project, bin().',
            links: []
          }
        ],
        questions: [
          {
            id: 'az104-m4-q1',
            question: 'Which Azure Network Watcher tool verifies whether an NSG rule allows or blocks a specific packet between a VM and an external IP?',
            options: ['Connection Troubleshoot', 'IP Flow Verify', 'Traffic Analytics', 'NSG Flow Logs'],
            correctIndex: 1,
            explanation: 'IP Flow Verify checks if a packet is allowed or denied to/from a VM and identifies the exact NSG rule responsible.'
          },
          {
            id: 'az104-m4-q2',
            question: 'Which Azure Monitor component defines who gets notified (email, SMS, webhook) when an alert rule fires?',
            options: ['Diagnostic Setting', 'Action Group', 'Data Collection Rule', 'Alert Processing Scope'],
            correctIndex: 1,
            explanation: 'Action Groups define the notification channels and automated actions invoked by Azure Monitor alerts.'
          }
        ]
      }
    ]
  },
  {
    id: 'aws-clf',
    code: 'AWS CLF',
    title: 'Cloud Practitioner',
    category: 'Cloud',
    description:
      'Build overall understanding of the AWS Cloud, core services, security architecture, and billing models.',
    passScore: 70,
    modules: [
      {
        id: 'aws-clf-m1',
        order: 1,
        title: 'Cloud Concepts',
        shortTitle: 'Cloud Concepts',
        duration: '30 mins',
        summary: 'AWS Well-Architected Framework pillars and cloud value propositions.',
        topics: [
          {
            id: 'well-arch',
            title: 'AWS Well-Architected Pillars',
            duration: '12 mins',
            videoTitle: '6 Pillars of AWS Well-Architected Framework',
            videoDuration: '10:00',
            notes: [
              'The 6 pillars are Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability.',
              'AWS Regions consist of multiple isolated Availability Zones (AZs) connected via redundant low-latency links.'
            ],
            keyPoints: [
              'Stop guessing capacity; scale on demand.',
              'Deploy across multiple AZs for high availability.'
            ],
            pdfTitle: 'AWS_CLF_Well_Architected.pdf',
            pdfSummary: 'Summary of AWS Cloud Adoption Framework and 6 design pillars.',
            links: []
          }
        ],
        questions: [
          {
            id: 'aws-m1-q1',
            question: 'Which pillar of the AWS Well-Architected Framework focuses on recovering from infrastructure disruptions and dynamically acquiring compute?',
            options: ['Operational Excellence', 'Reliability', 'Cost Optimization', 'Sustainability'],
            correctIndex: 1,
            explanation: 'The Reliability pillar encompasses workload resilience, failover across AZs, and automated recovery.'
          },
          {
            id: 'aws-m1-q2',
            question: 'Which AWS offering caches static content close to end users at Edge Locations worldwide?',
            options: ['Amazon CloudFront', 'AWS Direct Connect', 'Amazon Route 53', 'AWS Transit Gateway'],
            correctIndex: 0,
            explanation: 'Amazon CloudFront is a global Content Delivery Network (CDN) using AWS Edge Locations.'
          }
        ]
      },
      {
        id: 'aws-clf-m2',
        order: 2,
        title: 'Core AWS Services',
        shortTitle: 'Core Services',
        duration: '40 mins',
        summary: 'Compute (EC2, Lambda), Storage (S3, EBS), Databases (RDS, DynamoDB), and VPC networking.',
        topics: [
          {
            id: 'ec2-s3',
            title: 'EC2, Lambda, S3 & Databases',
            duration: '18 mins',
            videoTitle: 'Core AWS Building Blocks',
            videoDuration: '13:40',
            notes: [
              'Amazon S3 provides durable object storage (11 nines durability); Amazon EBS provides persistent block storage attached to EC2 instances.',
              'Amazon DynamoDB is a serverless NoSQL key-value/document database; Amazon RDS manages relational databases.'
            ],
            keyPoints: [
              'AWS Lambda executes serverless code for up to 15 minutes per invocation.',
              'VPC isolates resources inside a virtual private network.'
            ],
            pdfTitle: 'AWS_Core_Services_Map.pdf',
            pdfSummary: 'Cheat sheet of AWS compute, storage, and database services.',
            links: []
          }
        ],
        questions: [
          {
            id: 'aws-m2-q1',
            question: 'Which AWS database service is a fully managed, single-digit millisecond NoSQL key-value and document database?',
            options: ['Amazon RDS', 'Amazon Redshift', 'Amazon DynamoDB', 'Amazon Aurora'],
            correctIndex: 2,
            explanation: 'Amazon DynamoDB is AWS’s serverless NoSQL database built for high-throughput key-value and document workloads.'
          },
          {
            id: 'aws-m2-q2',
            question: 'Which storage service provides persistent block-level storage volumes for Amazon EC2 instances?',
            options: ['Amazon S3', 'Amazon EBS', 'Amazon Glacier', 'AWS Storage Gateway'],
            correctIndex: 1,
            explanation: 'Amazon Elastic Block Store (EBS) provides block storage volumes for use with EC2 instances.'
          }
        ]
      },
      {
        id: 'aws-clf-m3',
        order: 3,
        title: 'Security & Compliance',
        shortTitle: 'Security',
        duration: '35 mins',
        summary: 'IAM, KMS, Shield, WAF, CloudTrail, and AWS Artifact.',
        topics: [
          {
            id: 'iam-security',
            title: 'IAM & AWS Security Services',
            duration: '15 mins',
            videoTitle: 'IAM Policies, Roles & CloudTrail Auditing',
            videoDuration: '11:30',
            notes: [
              'AWS IAM manages users, groups, roles, and least-privilege JSON policies.',
              'AWS CloudTrail logs all API calls made in an account for auditing and compliance.'
            ],
            keyPoints: [
              'Never use the root user for everyday tasks.',
              'AWS Artifact provides on-demand compliance reports (SOC, PCI, ISO).'
            ],
            pdfTitle: 'AWS_Security_Overview.pdf',
            pdfSummary: 'Comparison of GuardDuty, Inspector, Macie, and CloudTrail.',
            links: []
          }
        ],
        questions: [
          {
            id: 'aws-m3-q1',
            question: 'Which AWS service records API calls and user activity across your AWS account for compliance auditing?',
            options: ['Amazon CloudWatch', 'AWS CloudTrail', 'AWS Config', 'AWS Shield'],
            correctIndex: 1,
            explanation: 'AWS CloudTrail records AWS API calls and delivers log files for governance, compliance, and operational auditing.'
          },
          {
            id: 'aws-m3-q2',
            question: 'Where can an organization download AWS compliance reports such as ISO 27001 and SOC 2 certifications?',
            options: ['AWS Artifact', 'AWS Trusted Advisor', 'AWS Budgets', 'Amazon Inspector'],
            correctIndex: 0,
            explanation: 'AWS Artifact is the self-service portal for accessing AWS security and compliance reports.'
          }
        ]
      },
      {
        id: 'aws-clf-m4',
        order: 4,
        title: 'Billing & Support',
        shortTitle: 'Billing',
        duration: '25 mins',
        summary: 'Pricing models, Savings Plans, AWS Organizations, and Support Plans.',
        topics: [
          {
            id: 'billing-support',
            title: 'Pricing & Support Plans',
            duration: '12 mins',
            videoTitle: 'On-Demand, Reserved, Spot & Support Tiers',
            videoDuration: '09:45',
            notes: [
              'Spot Instances offer up to 90% discount for fault-tolerant, flexible workloads.',
              'Enterprise Support includes a dedicated Technical Account Manager (TAM) and <15-minute critical response.'
            ],
            keyPoints: [
              'Consolidated billing under AWS Organizations pools usage for volume discounts.',
              'AWS Cost Explorer visualizes historical spend and forecasts future costs.'
            ],
            pdfTitle: 'AWS_Billing_Support_Matrix.pdf',
            pdfSummary: 'Support plans: Basic, Developer, Business, Enterprise On-Ramp, Enterprise.',
            links: []
          }
        ],
        questions: [
          {
            id: 'aws-m4-q1',
            question: 'Which AWS Support plan is the lowest tier that includes a designated Technical Account Manager (TAM)?',
            options: ['Developer', 'Business', 'Enterprise', 'Basic'],
            correctIndex: 2,
            explanation: 'Only AWS Enterprise Support (and Enterprise On-Ramp with pooled TAMs) provides Technical Account Manager guidance; full designated TAM is in Enterprise.'
          },
          {
            id: 'aws-m4-q2',
            question: 'Which EC2 purchasing option provides the steepest discount (up to 90%) for stateless batch jobs that can handle interruptions?',
            options: ['On-Demand Instances', 'Spot Instances', 'Dedicated Hosts', 'Convertible Reserved Instances'],
            correctIndex: 1,
            explanation: 'Spot Instances leverage unused EC2 capacity at up to 90% off On-Demand rates, subject to 2-minute interruption notices.'
          }
        ]
      }
    ]
  }
];
