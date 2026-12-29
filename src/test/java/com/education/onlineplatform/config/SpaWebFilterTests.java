package com.education.onlineplatform.config;

import java.util.concurrent.atomic.AtomicReference;

import org.junit.jupiter.api.Test;
import org.springframework.mock.http.server.reactive.MockServerHttpRequest;
import org.springframework.mock.web.server.MockServerWebExchange;

import reactor.core.publisher.Mono;

import static org.junit.jupiter.api.Assertions.assertEquals;

class SpaWebFilterTests {

    private final SpaWebFilter filter = new SpaWebFilter();

    @Test
    void forwardsApiRootWithoutRewritingItToTheSpa() {
        assertForwardedPath("/api", "/api");
    }

    @Test
    void forwardsApiEndpointWithoutRewritingItToTheSpa() {
        assertForwardedPath("/api/courses", "/api/courses");
    }

    @Test
    void rewritesClientSideRoutesToTheSpaEntryPoint() {
        assertForwardedPath("/courses/design", "/index.html");
    }

    private void assertForwardedPath(String requestPath, String expectedPath) {
        var exchange = MockServerWebExchange.from(
                MockServerHttpRequest.get("http://localhost" + requestPath).build());
        var forwardedPath = new AtomicReference<String>();

        filter.filter(exchange, rewritten -> {
            forwardedPath.set(rewritten.getRequest().getURI().getPath());
            return Mono.empty();
        }).block();

        assertEquals(expectedPath, forwardedPath.get());
    }
}
