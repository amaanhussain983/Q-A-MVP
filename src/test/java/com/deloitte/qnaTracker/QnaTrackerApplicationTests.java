package com.deloitte.qnaTracker;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
@EnabledIfSystemProperty(named = "qna.integration", matches = "true")
class QnaTrackerApplicationTests {

	@Test
	void contextLoads() {
	}

}
