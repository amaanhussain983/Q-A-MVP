package com.deloitte.qnaTracker.domain.interview.service.read;

import com.deloitte.qnaTracker.common.enums.ApprovalStatus;
import com.deloitte.qnaTracker.domain.interview.document.InterviewQuestion;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

@Service
public class InterviewQuestionReadService {
    private final MongoTemplate mongoTemplate;

    public InterviewQuestionReadService(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    public Page<InterviewQuestion> search(String designation, String domain, String account, Pageable pageable) {
        Query query = approvedQuery(designation, domain, account);
        long total = mongoTemplate.count(query, InterviewQuestion.class);
        query.with(pageable).with(Sort.by(Sort.Direction.DESC, "createdAt"));
        List<InterviewQuestion> content = mongoTemplate.find(query, InterviewQuestion.class);
        return new PageImpl<>(content, pageable, total);
    }

    public List<InterviewQuestion> findApproved(String designation, String domain, String account) {
        return mongoTemplate.find(approvedQuery(designation, domain, account)
                .with(Sort.by(Sort.Direction.DESC, "createdAt")), InterviewQuestion.class);
    }

    public List<InterviewQuestion> findPending() {
        return mongoTemplate.find(Query.query(Criteria.where("approvalStatus").is(ApprovalStatus.PENDING))
                .with(Sort.by(Sort.Direction.ASC, "createdAt")), InterviewQuestion.class);
    }

    private Query approvedQuery(String designation, String domain, String account) {
        List<Criteria> criteria = new ArrayList<>();
        criteria.add(Criteria.where("approvalStatus").is(ApprovalStatus.APPROVED));
        addExact(criteria, "designation", designation);
        addExact(criteria, "domain", domain);
        addExact(criteria, "account", account);
        return Query.query(new Criteria().andOperator(criteria.toArray(Criteria[]::new)));
    }

    private void addExact(List<Criteria> criteria, String field, String value) {
        if (value != null && !value.isBlank()) {
            criteria.add(Criteria.where(field).regex("^" + Pattern.quote(value.trim()) + "$", "i"));
        }
    }
}
