package com.deloitte.qnaTracker.domain.interview.repository.mongo;

import com.deloitte.qnaTracker.domain.interview.document.InterviewQuestion;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.UUID;

public interface InterviewQuestionRepository extends MongoRepository<InterviewQuestion, UUID> {}
