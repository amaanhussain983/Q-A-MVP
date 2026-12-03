package com.deloitte.qnaTracker.unit;

import com.deloitte.qnaTracker.common.enums.ApprovalStatus;
import com.deloitte.qnaTracker.domain.interview.document.InterviewQuestion;
import com.deloitte.qnaTracker.domain.interview.dto.ContributeQuestionRequest;
import com.deloitte.qnaTracker.domain.interview.dto.QuestionApprovalRequest;
import com.deloitte.qnaTracker.domain.interview.repository.mongo.InterviewQuestionRepository;
import com.deloitte.qnaTracker.domain.interview.service.read.InterviewQuestionReadService;
import com.deloitte.qnaTracker.domain.interview.service.write.InterviewQuestionWriteService;
import com.deloitte.qnaTracker.domain.interview.service.write.QuestionApprovalWriteService;
import org.junit.jupiter.api.Test;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Query;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.mockito.ArgumentCaptor.forClass;

class InterviewApprovalServiceTest {
    private final InterviewQuestionRepository repository = mock(InterviewQuestionRepository.class);
    private final InterviewQuestionWriteService contributionService =
            new InterviewQuestionWriteService(repository, mock(com.deloitte.qnaTracker.domain.user.repository.jpa.UserRepository.class));
    private final QuestionApprovalWriteService approvalService = new QuestionApprovalWriteService(repository);

    @Test
    void employeeContributionStartsPending() {
        UUID employeeId = UUID.randomUUID();
        when(repository.save(any(InterviewQuestion.class))).thenAnswer(invocation -> invocation.getArgument(0));

        InterviewQuestion saved = contributionService.contribute(employeeId,
                new ContributeQuestionRequest("Question", "Answer", "Analyst", "Cloud", "Account A"));

        assertEquals(ApprovalStatus.PENDING, saved.getApprovalStatus());
        assertEquals(employeeId, saved.getContributorId());
    }

    @Test
    void adminApprovalAndRejectionStoreFeedback() {
        assertReview(ApprovalStatus.APPROVED, "Approved feedback");
        assertReview(ApprovalStatus.REJECTED, "Please clarify the answer");
    }

    @Test
    void approvedQuestionFiltersAreIncludedInExportQuery() {
        MongoTemplate mongoTemplate = mock(MongoTemplate.class);
        when(mongoTemplate.find(any(Query.class), eq(InterviewQuestion.class))).thenReturn(List.of());
        InterviewQuestionReadService readService = new InterviewQuestionReadService(mongoTemplate);

        readService.findApproved("Senior Consultant", "Cloud", "Account A");

        var queryCaptor = forClass(Query.class);
        verify(mongoTemplate).find(queryCaptor.capture(), eq(InterviewQuestion.class));
        String queryText = queryCaptor.getValue().getQueryObject().toString();
        assertTrue(queryText.contains("APPROVED"));
        assertTrue(queryText.contains("designation"));
        assertTrue(queryText.contains("domain"));
        assertTrue(queryText.contains("account"));
    }

    private void assertReview(ApprovalStatus status, String feedback) {
        InterviewQuestion pending = new InterviewQuestion();
        pending.setQuestionId(UUID.randomUUID());
        pending.setApprovalStatus(ApprovalStatus.PENDING);
        when(repository.findById(pending.getQuestionId())).thenReturn(Optional.of(pending));
        when(repository.save(any(InterviewQuestion.class))).thenAnswer(invocation -> invocation.getArgument(0));

        InterviewQuestion reviewed = approvalService.review(pending.getQuestionId(), UUID.randomUUID(),
                new QuestionApprovalRequest(status, feedback));

        assertEquals(status, reviewed.getApprovalStatus());
        assertEquals(feedback, reviewed.getFeedback());
    }
}
