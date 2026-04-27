/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const POSCO_BLUE = '#004098';
export const POSCO_SILVER = '#9EA1A4';

export type Language = 'ko' | 'en';
export type Tone = 'firm' | 'soft' | 'indirect';
export type Situation = 'budget' | 'schedule' | 'scope' | 'priority';
export type Recipient = 'client' | 'boss' | 'colleague' | 'partner';

export const SITUATION_LABELS: Record<Situation, { ko: string; en: string }> = {
  budget: { ko: '예산 부족', en: 'Budget Constraints' },
  schedule: { ko: '일정 중복', en: 'Schedule Conflict' },
  scope: { ko: '범위 초과', en: 'Scope Exceedance' },
  priority: { ko: '우선순위 조정', en: 'Priority Shift' },
};

export const RECIPIENT_LABELS: Record<Recipient, { ko: string; en: string }> = {
  client: { ko: '거래처/고객', en: 'Client/Customer' },
  boss: { ko: '직장 상사', en: 'Superior/Boss' },
  colleague: { ko: '동료/담당자', en: 'Colleague/Peer' },
  partner: { ko: '외부 파트너', en: 'External Partner' },
};

export const TONE_LABELS: Record<Tone, { ko: string; en: string }> = {
  firm: { ko: '단호함', en: 'Firm' },
  soft: { ko: '부드러움', en: 'Soft' },
  indirect: { ko: '우회적', en: 'Indirect' },
};

export interface EmailTemplate {
  subject: string;
  body: string;
}

export const TEMPLATES: Record<Language, Record<Situation, Record<Recipient, Record<Tone, EmailTemplate>>>> = {
  ko: {
    budget: {
      client: {
        firm: { subject: '[안내] 제안 주신 프로젝트 예산 검토 결과', body: '안녕하십니까. 보내주신 제안은 내부적으로 신중히 검토하였으나, 현재 할당된 예산 규모를 초과하여 진행이 불가능함을 안내드립니다.' },
        soft: { subject: '[제안 감사] 프로젝트 예산 관련 회신', body: '좋은 제안 주셔서 감사합니다. 아쉽게도 현재 저희 부서의 예산 집행이 마무리 단계에 있어, 이번에는 함께하기 어려울 것 같습니다. 차후 기회가 되면 꼭 다시 연락드리고 싶습니다.' },
        indirect: { subject: '프로젝트 협업 관련 검토 의견', body: '보내주신 제안서는 잘 보았습니다. 다만 현재 저희 재무 계획상 즉시 착수가 어려운 상황이라, 예산 배정이 새로 이루어지는 시점에 다시 논의하는 것이 좋을 것 같습니다.' },
      },
      boss: {
        firm: { subject: '보고: 요청하신 과제 예산 부적합 안내', body: '지시하신 과제는 분석 결과 현재 가용 예산 내에서는 품질 확보가 어렵습니다. 추가 예산 승인 없이는 진행이 불가한 점 보고드립니다.' },
        soft: { subject: '요청 주신 과제 진행 의견', body: '작성하신 방향성은 매우 공감합니다. 다만 현재 예산 상황이 다소 타이트하여, 일부 항목을 조정하거나 다음 분기에 진행하는 방안에 대해 상의드리고 싶습니다.' },
        indirect: { subject: '예산 현황 및 과제 실행안 검토', body: '요청하신 업무를 위해 현재 집행 중인 프로젝트들의 잔여 예산을 살피고 있습니다. 재원 확보 상황에 따라 실행 시점을 다시 보고드리겠습니다.' },
      },
      colleague: {
        firm: { subject: '협조 요청에 대한 거절 안내', body: '요청하신 건은 현재 저희 팀 예산 항목에 해당하지 않아 협조가 어렵습니다.' },
        soft: { subject: '예산 관련 협조 회신', body: '도와드리고 싶지만, 이번 분기 저희 쪽 예산이 이미 다 소진되어 버렸네요. 다음번에 미리 말씀해 주시면 꼭 반영하도록 하겠습니다.' },
        indirect: { subject: '업무 협조 관련 검토', body: '현재 저희 팀 예산 운영 계획상 바로 반영하기엔 무리가 있을 것 같습니다. 사업 계획 조정이 있을 때 다시 한번 살펴볼게요.' },
      },
      partner: {
        firm: { subject: '협업 제안 거절 통보', body: '귀사의 제안은 감사하게 받아보았습니다. 그러나 당사의 현재 예산 가이드라인과 맞지 않아 이번 협업은 진행하지 않기로 결정하였습니다.' },
        soft: { subject: '제안 주신 협업 모델에 대한 회신', body: '훌륭한 제안 감사드립니다. 저희가 현재 내부 비용 절감 기간이라 즉시 추진이 어려운 점 양해 부탁드립니다. 좋은 결과 있으시길 응원합니다.' },
        indirect: { subject: '프로젝트 검토 결과 안내', body: '현재 당사의 투자 우선순위가 다른 부문에 맞춰져 있어, 예산 확보에 다소 시간이 걸릴 것으로 보입니다. 추후 다시 연락드리겠습니다.' },
      }
    },
    schedule: {
      client: {
        firm: { subject: '일정 중복으로 인한 프로젝트 참여 불가 안내', body: '동 기간에 진행되는 선행 프로젝트들로 인해 제안 주신 일정에는 참여가 불가능합니다. 일정 조정이 필요합니다.' },
        soft: { subject: '일정 협의에 대한 감사 및 양해 요청', body: '관심 가져주셔서 감사합니다. 현재 팀 전원이 프로젝트에 투입된 상태라, 요청하신 일정에는 최상의 품질을 보장해 드리기 어려울 것 같아 정중히 사과드립니다.' },
        indirect: { subject: '착수 일정 관련 검토 보고', body: '현재 진행 중인 업무들의 종료 시점이 유동적이라, 말씀하신 날짜에 바로 시작하는 것에는 리스크가 있습니다. 조금 더 안정적인 시점에 다시 논의하면 좋겠습니다.' },
      },
      boss: {
        firm: { subject: '보고: 일정 중복으로 인한 과제 지연', body: '현재 진행 중인 A 프로젝트의 마감 기한이 겹쳐 지시하신 과제를 제때 수행하기 어렵습니다. 우선순위 결정이 필요합니다.' },
        soft: { subject: '업무 일정에 관한 상의', body: '요청하신 업무를 완벽히 수행하고 싶은데, 지금 맡고 있는 업무들과 일정이 겹치는 부분이 있네요. 업무의 선후 관계를 조정해 주신다면 최선을 다해 진행하겠습니다.' },
        indirect: { subject: '주간 업무 및 추가 일정 검토', body: '현재 업무 로드를 확인하고 있습니다. 기존 일정들을 효율화하여 요청하신 일을 수행할 수 있는 시간을 확보해 본 뒤 다시 말씀드리겠습니다.' },
      },
      colleague: {
        firm: { subject: '회의 참여 불가 회신', body: '해당 시간에는 이미 다른 회의가 있어서 참석이 불가능합니다.' },
        soft: { subject: '미팅 일정 관련 양해', body: '아쉽게도 말씀하신 시간에 제가 외근이 잡혀 있네요. 회의록 공유해 주시면 나중에 확인하고 의견 전달하겠습니다.' },
        indirect: { subject: '일정 확인 및 회신', body: '제 캘린더가 꽉 차 있어서 바로 확답을 드리기 어렵네요. 조정이 가능한 부분이 있는지 확인하고 다시 톡 드릴게요.' },
      },
      partner: {
        firm: { subject: '행사 초청 거절 안내', body: '초청해 주셔서 감사하나, 당일 내부 행사가 예정되어 있어 참석이 어렵습니다.' },
        soft: { subject: '초대해 주셔서 감사합니다', body: '뜻깊은 자리에 초대해 주셔서 감사드려요. 미리 계획된 일정 때문에 직접 찾아뵙지 못해 아쉽습니다. 행사의 성공적인 개최를 기원합니다.' },
        indirect: { subject: '일정 관련 회신', body: '그날 일정이 유동적이라 확답을 드리기가 조심스럽네요. 상황을 보고 참석이 가능해지면 다시 연락드려도 될까요?' },
      }
    },
    scope: {
      client: {
        firm: { subject: '업무 범위(Scope) 조정 실패에 따른 불가 안내', body: '요청하신 추가 내용은 계약된 업무 범위를 과도하게 벗어납니다. 별도의 추가 계약 없이는 진행이 불가함을 안내드립니다.' },
        soft: { subject: '추가 요청 사항에 대한 검토 의견', body: '아이디어가 좋으시네요! 다만, 현재 저희가 약속드린 범위 안에서 마무리하는 것이 우선이라, 추가 건은 다음 단계에서 논의하는 것이 어떨까 합니다.' },
        indirect: { subject: '서비스 범위 상세 안내', body: '말씀하신 내용은 현재 서비스 수준 협약(SLA) 범위 밖의 사항입니다. 이 부분을 지원하기 위해 필요한 리소스를 산정해 본 뒤 다시 제안드리겠습니다.' },
      },
      boss: {
        firm: { subject: '보고: 신규 과제 범위 초과 리포트', body: '지시하신 과제는 현재 저희 부서의 R&R을 넘어서는 범위입니다. 관련 부서와의 조정이 선행되어야 합니다.' },
        soft: { subject: '과제 범위에 대한 개인적 의견', body: '업무의 확장이 필요하다는 점은 인지했습니다. 다만 현재 저희 인력으로 모든 범위를 커버하기엔 다소 무리가 있어 보여요. 핵심적인 부분부터 집중하는 건 어떨까요?' },
        indirect: { subject: '업무 분장 및 범위 검토', body: '요청하신 업무를 위해 필요한 전문 역량이 저희 부서 외에도 걸쳐 있네요. 타 부서의 협조 가능성을 먼저 타진해 본 뒤 보고드리겠습니다.' },
      },
      colleague: {
        firm: { subject: '업무 협조 거절 알림', body: '그건 제 담당 업무가 아닙니다. 해당 부서에 직접 확인하시기 바랍니다.' },
        soft: { subject: '담당 업무 확인 요청', body: '제가 도와드리고는 싶지만, 그 건은 제가 권한이 없는 부분이라 실수가 생길까 봐 걱정되네요. 담당자인 OO님께 여쭤보시는 게 가장 확실할 것 같아요.' },
        indirect: { subject: '업무 가이드라인 확인', body: '해당 프로세스가 저희 쪽에서 처리하는 게 맞는지 확인이 좀 필요할 것 같습니다. 가이드라인을 다시 살펴보고 말씀드릴게요.' },
      },
      partner: {
        firm: { subject: '계약 외 요청 거절', body: '기존 계약의 범위를 준수해 주시기 바랍니다. 추가 요청은 별도 견적 발송이 필요합니다.' },
        soft: { subject: '상호 업무 범위에 대한 협의', body: '파트너사에서 제안해 주신 추가 서비스는 매우 좋아 보입니다. 이번 프로젝트 목표와는 조금 거리가 있어 보여, 본업에 집중하는 것이 양사에 더 이득일 것 같습니다.' },
        indirect: { subject: '기능 추가 관련 검토', body: '논의하신 신규 기능이 전체 시스템에 미칠 영향을 검토 중입니다. 범위를 확정 짓기 전에 기술적인 검증이 선행되어야 할 것 같습니다.' },
      }
    },
    priority: {
      client: {
        firm: { subject: '우선순위 조정으로 인한 과제 중단 안내', body: '전사적 전략 수정에 따라 귀사의 프로젝트는 후순위로 밀려나게 되었습니다. 잠정 중단됨을 통보합니다.' },
        soft: { subject: '프로젝트 진행 순서 변경에 대한 양해', body: '오래 기다려 주셨는데 죄송합니다. 내부 긴급 현안이 발생하여, 귀사의 건을 좀 더 완벽하게 처리하기 위해 시점을 조정하게 되었습니다.' },
        indirect: { subject: '향후 로드맵 및 일정 안내', body: '현재 당사의 핵심 역량을 집중하고 있는 프로젝트가 마무리되는 대로 귀사의 요청을 1순위로 검토할 예정입니다. 양해 부탁드립니다.' },
      },
      boss: {
        firm: { subject: '보고: 우선순위 재산정 결과', body: '보고된 과제 중 시급성을 고려할 때 지시하신 건은 이번 달 실행 리스트에서 제외하였습니다.' },
        soft: { subject: '업무 우선순위에 관한 건', body: '팀의 성과를 극대화하기 위해 좀 더 영향력이 큰 업무에 집중하고 있습니다. 요청하신 일은 다음 주에 착수해도 큰 지장이 없을지 상의드리고 싶습니다.' },
        indirect: { subject: '리소스 배분 최적화 보고', body: '현재 모든 인력이 투입된 핵심 과제들의 진행률을 살피고 있습니다. 여유 가동 인력이 발생하는 즉시 요청하신 업무에 배정하겠습니다.' },
      },
      colleague: {
        firm: { subject: '업무 요청 반려', body: '지금은 그 업무보다 우선 처리해야 할 일들이 많아 도와주기 어렵습니다.' },
        soft: { subject: '업무 순서 양해 요청', body: '지금 제가 데드라인이 코앞인 일이 있어서요. 이거만 끝내고 바로 도와줘도 될까요? 한두 시간 정도면 될 것 같아요.' },
        indirect: { subject: '현황 체크 및 공유', body: '오늘 처리해야 할 리스트가 좀 많네요. 오후 늦게라도 비는 시간이 생기면 다시 알려줄게요.' },
      },
      partner: {
        firm: { subject: '제안 검토 보류 안내', body: '현재 신규 비즈니스 검토가 가능하지 않은 상황입니다. 추후 연락 부탁드립니다.' },
        soft: { subject: '협력 제안에 대한 향후 계획 회신', body: '보내주신 제안은 소중히 보관하고 있습니다. 현재 추진 중인 프로젝트가 완료되는 시점에 가장 먼저 검토 대상에 올릴 수 있도록 하겠습니다.' },
        indirect: { subject: '시장 상황 및 내부 계획 검토', body: '현재 시장 변동성이 커서 내부적으로도 방향성을 재점검하고 있습니다. 확정되는 대로 다시 말씀나누는 것이 좋을 것 같습니다.' },
      }
    }
  },
  en: {
    budget: {
      client: {
        firm: { subject: '[Notice] Outcome of Budget Review for Proposed Project', body: 'Dear Team, we have carefully reviewed your proposal. However, it exceeds our currently allocated budget, making it impossible to proceed at this time.' },
        soft: { subject: '[Thank You] Response Regarding Project Budget', body: 'Thank you for your excellent proposal. Unfortunately, our departmental budget is nearing its limit for this cycle, so we cannot move forward this time. We hope to reconnect in the future.' },
        indirect: { subject: 'Feedback on Project Collaboration Proposal', body: 'We have received your proposal. Due to our current financial planning, an immediate start is difficult. It would be best to re-discuss this when the next budget is allocated.' },
      },
      boss: {
        firm: { subject: 'Report: Insufficient Budget for Requested Project', body: 'Regarding the project you assigned, our analysis shows it is not feasible to ensure quality within the existing budget. We cannot proceed without additional approval.' },
        soft: { subject: 'Opinion on Requested Task Execution', body: 'I fully agree with the direction of the task. However, since the budget is tight, would it be possible to adjust some items or postpone it to the next quarter?' },
        indirect: { subject: 'Review of Budget Status and Task Implementation', body: 'We are monitoring the remaining budget from ongoing projects for this task. I will report back on the execution timing once resources are secured.' },
      },
      colleague: {
        firm: { subject: 'Notice Regarding Cooperation Request', body: 'We cannot assist with this request as it does not fall under our team\'s budget categories.' },
        soft: { subject: 'Response Regarding Budget Cooperation', body: 'I would love to help, but our budget for this quarter is already depleted. Please let us know in advance next time so we can plan for it.' },
        indirect: { subject: 'Review of Cooperation Request', body: 'It seems difficult to reflect this in our current budget operations. Let\'s revisit this when there is an adjustment in the business plan.' },
      },
      partner: {
        firm: { subject: 'Rejection of Collaboration Proposal', body: 'We appreciate your proposal. However, we have decided not to proceed as it does not align with our current budget guidelines.' },
        soft: { subject: 'Response to Proposed Collaboration Model', body: 'Thank you for the wonderful proposal. Please understand we cannot initiate this now due to internal cost-cutting measures. We wish you the best of luck.' },
        indirect: { subject: 'Outcome of Project Review', body: 'Currently, our investment priority is focused elsewhere, so budget allocation may take some time. We will reach out to you later.' },
      }
    },
    schedule: {
      client: {
        firm: { subject: 'Cannot Participate in Project Due to Schedule Conflict', body: 'Due to prior projects running simultaneously, we are unable to participate in your proposed timeline. A schedule adjustment is required.' },
        soft: { subject: 'Thank You for the Inquiry and Request for Understanding', body: 'Thank you for your interest. Since the entire team is currently deployed, we cannot guarantee top quality for your requested dates and must respectfully decline.' },
        indirect: { subject: 'Review of Commencement Schedule', body: 'The end dates of our current projects are fluid, so there is a risk in starting on your requested date. Let\'s discuss this again at a more stable time.' },
      },
      boss: {
        firm: { subject: 'Report: Project Delay Due to Schedule Overlap', body: 'The deadline for Project A overlaps with your assigned task, making it impossible to complete on time. We need to decide on priorities.' },
        soft: { subject: 'Consultation on Work Schedule', body: 'I aim to complete this task perfectly, but it overlaps with my current responsibilities. If you could adjust the task order, I will do my best to proceed.' },
        indirect: { subject: 'Review of Weekly Tasks and Additional Schedule', body: 'I am auditing the current workload. I will see if I can optimize existing schedules to secure time for this and report back.' },
      },
      colleague: {
        firm: { subject: 'Cannot Attend Meeting', body: 'I already have another meeting scheduled at that time and cannot attend.' },
        soft: { subject: 'Apology Regarding Meeting Schedule', body: 'Unfortunately, I have an outside appointment then. Please share the meeting minutes, and I will provide my feedback later.' },
        indirect: { subject: 'Schedule Confirmation and Response', body: 'My calendar is currently full, so I cannot give a definitive answer. I\'ll check for any flexibility and get back to you.' },
      },
      partner: {
        firm: { subject: 'Notice Regarding Declining Event Invitation', body: 'Thank you for the invitation, but I cannot attend due to an internal event scheduled on the same day.' },
        soft: { subject: 'Thank You for the Invitation', body: 'Thank you for inviting me to such a meaningful event. I am sorry I cannot make it due to a pre-planned schedule. I wish you a successful event.' },
        indirect: { subject: 'Response Regarding Schedule', body: 'My schedule for that day is fluid, so I am hesitant to confirm. May I contact you again if my availability changes?' },
      }
    },
    scope: {
      client: {
        firm: { subject: 'Decline Due to Excessive Scope', body: 'The additional requests significantly exceed the contracted scope. We cannot proceed without a separate additional agreement.' },
        soft: { subject: 'Feedback on Additional Requests', body: 'That\'s a great idea! However, our priority is finishing within the promised scope, so perhaps we can discuss the additions in the next phase.' },
        indirect: { subject: 'Notice Regarding Service Scope', body: 'Your request falls outside our current SLA. I will estimate the resources needed to support this and send a new proposal.' },
      },
      boss: {
        firm: { subject: 'Report: New Task Exceeds Dept Scope', body: 'The assigned task exceeds our department\'s R&R. Coordination with related departments must come first.' },
        soft: { subject: 'Opinion on Task Scope Expansion', body: 'I recognize the need for expansion. However, it seems difficult for our current staff to cover everything. How about focusing on the core aspects first?' },
        indirect: { subject: 'Review of R&R and Scope', body: 'The required expertise for this task spans beyond our department. I will check for potential cooperation from other teams and report back.' },
      },
      colleague: {
        firm: { subject: 'Notice Regarding Work Cooperation Rejection', body: 'That is not part of my responsibilities. Please check directly with the relevant department.' },
        soft: { subject: 'Request for Responsibility Confirmation', body: 'I want to help, but I lack the authority for that task and fear making a mistake. It would be best to ask [Name], who is in charge.' },
        indirect: { subject: 'Guideline Confirmation', body: 'I need to verify if this process is something we handle. I will review the guidelines and let you know.' },
      },
      partner: {
        firm: { subject: 'Decline of Out-of-Contract Request', body: 'Please adhere to the existing contract scope. Additional requests require a separate quote.' },
        soft: { subject: 'Consultation on Mutual Work Scope', body: 'The additional services you proposed seem great. However, focusing on the primary goal would be more beneficial for both parties.' },
        indirect: { subject: 'Review of Feature Addition', body: 'We are reviewing the impact of the proposed feature on the whole system. Technical validation is needed before finalizing the scope.' },
      }
    },
    priority: {
      client: {
        firm: { subject: 'Project Suspension Due to Priority Shift', body: 'Following a corporate strategy change, your project has been de-prioritized and is now indefinitely suspended.' },
        soft: { subject: 'Request for Understanding Regarding Project Order', body: 'I apologize for the delay. An urgent internal issue arose, and we need to adjust the timing to handle your project perfectly.' },
        indirect: { subject: 'Future Roadmap and Schedule Notice', body: 'As soon as our current high-priority project is finished, we will review your request as priority one. We appreciate your patience.' },
      },
      boss: {
        firm: { subject: 'Report: Outcome of Priority Re-evaluation', body: 'Considering urgency, we have removed the assigned task from this month\'s execution list.' },
        soft: { subject: 'On the Topic of Task Priorities', body: 'We are focusing on high-impact tasks to maximize team performance. Can we discuss starting your requested task next week?' },
        indirect: { subject: 'Report on Resource Allocation Optimization', body: 'We are monitoring the progress of core tasks where all staff are deployed. I will assign your task as soon as resources become available.' },
      },
      colleague: {
        firm: { subject: 'Decline of Work Request', body: 'I have many urgent tasks to handle first and cannot help you right now.' },
        soft: { subject: 'Request for Understanding on Task Order', body: 'I am facing a tight deadline right now. Can I help you as soon as I finish this? It should only take an hour or two.' },
        indirect: { subject: 'Status Check and Sharing', body: 'I have a long list of tasks to handle today. I will let you know later this afternoon if I find a gap.' },
      },
      partner: {
        firm: { subject: 'Notice Regarding Deferral of Proposal Review', body: 'Currently, we are not in a position to review new business. Please contact us later.' },
        soft: { subject: 'Response on Future Plans for Collaboration Proposal', body: 'We have carefully saved your proposal. We will make it our first priority for review once the current project is completed.' },
        indirect: { subject: 'Review of Market Sentiment and Internal Plans', body: 'Market volatility is high, so we are re-examining our internal direction. Let\'s talk again once things are finalized.' },
      }
    }
  }
};
