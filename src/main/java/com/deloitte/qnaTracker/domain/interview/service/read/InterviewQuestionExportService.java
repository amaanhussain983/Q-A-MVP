package com.deloitte.qnaTracker.domain.interview.service.read;

import com.deloitte.qnaTracker.domain.interview.document.InterviewQuestion;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InterviewQuestionExportService {
    private final InterviewQuestionReadService questionReadService;

    public InterviewQuestionExportService(InterviewQuestionReadService questionReadService) {
        this.questionReadService = questionReadService;
    }

    public String exportCsv(String designation, String domain, String account) {
        List<InterviewQuestion> questions = questionReadService.findApproved(designation, domain, account);
        StringBuilder csv = new StringBuilder("question,answer,designation,domain,account\r\n");
        for (InterviewQuestion question : questions) {
            csv.append(cell(question.getQuestion())).append(',')
                    .append(cell(question.getAnswer())).append(',')
                    .append(cell(question.getDesignation())).append(',')
                    .append(cell(question.getDomain())).append(',')
                    .append(cell(question.getAccount())).append("\r\n");
        }
        return csv.toString();
    }

    private String cell(String value) {
        if (value == null) return "";
        return "\"" + value.replace("\"", "\"\"") + "\"";
    }
}
