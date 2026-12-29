package com.education.onlineplatform.config;

import java.net.URI;

import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.web.server.WebFilter;
import org.springframework.web.server.WebFilterChain;

import reactor.core.publisher.Mono;

@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class SpaWebFilter implements WebFilter {

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, WebFilterChain chain) {
        String path = exchange.getRequest().getURI().getPath();
        boolean isGet = exchange.getRequest().getMethod().matches("GET");
        boolean isApiPath = path.equals("/api") || path.startsWith("/api/");

        if (isGet && !path.equals("/") && !path.startsWith("/index.html")
                && !path.contains(".") && !isApiPath) {
            ServerWebExchange rewritten = exchange.mutate()
                    .request(exchange.getRequest().mutate()
                            .uri(URI.create("/index.html"))
                            .build())
                    .build();
            return chain.filter(rewritten);
        }

        return chain.filter(exchange);
    }
}
