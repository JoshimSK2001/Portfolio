package com.portfolio.config;

import com.portfolio.entity.AdminUser;
import com.portfolio.entity.Project;
import com.portfolio.entity.Skill;
import com.portfolio.repository.AdminUserRepository;
import com.portfolio.repository.ProjectRepository;
import com.portfolio.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    @Bean
    CommandLineRunner seed(AdminUserRepository admins, ProjectRepository projects, SkillRepository skills, PasswordEncoder encoder) {
        return args -> {
            if (admins.count() == 0) {
                admins.save(AdminUser.builder().email("admin@portfolio.dev").password(encoder.encode("ChangeMe123!")).build());
            }
            if (projects.count() == 0) {
                projects.save(Project.builder().title("AI Portfolio").description("Advanced portfolio with CMS-style admin").techStack("React, Spring Boot, PostgreSQL").githubUrl("https://github.com/your/repo").liveUrl("https://your-portfolio.dev").build());
            }
            if (skills.count() == 0) {
                skills.save(Skill.builder().name("React").category("Frontend").level(92).build());
                skills.save(Skill.builder().name("Spring Boot").category("Backend").level(90).build());
                skills.save(Skill.builder().name("PostgreSQL").category("Database").level(87).build());
            }
        };
    }
}
