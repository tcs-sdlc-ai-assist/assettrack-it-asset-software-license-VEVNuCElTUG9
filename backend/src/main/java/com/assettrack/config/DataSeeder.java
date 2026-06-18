package com.assettrack.config;

import com.assettrack.model.Asset;
import com.assettrack.model.AssetStatus;
import com.assettrack.model.InventoryRecord;
import com.assettrack.model.LicensePolicy;
import com.assettrack.model.User;
import com.assettrack.repository.AssetRepository;
import com.assettrack.repository.InventoryRecordRepository;
import com.assettrack.repository.PolicyRepository;
import com.assettrack.repository.UserRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final PolicyRepository policyRepository;
    private final AssetRepository assetRepository;
    private final InventoryRecordRepository inventoryRecordRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      PolicyRepository policyRepository,
                      AssetRepository assetRepository,
                      InventoryRecordRepository inventoryRecordRepository,
                      BCryptPasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.policyRepository = policyRepository;
        this.assetRepository = assetRepository;
        this.inventoryRecordRepository = inventoryRecordRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            log.info("Database already seeded — skipping data initialization");
            return;
        }

        log.info("Starting database seeding...");

        seedUsers();
        List<LicensePolicy> policies = seedPolicies();
        seedAssets(policies);
        seedInventoryRecords();

        log.info("Database seeding completed successfully");
    }

    private void seedUsers() {
        log.info("Seeding demo users...");

        String encodedPassword = passwordEncoder.encode("Passw0rd!");

        User manager = new User("manager", encodedPassword, "ROLE_MANAGER");
        User compliance = new User("compliance", encodedPassword, "ROLE_COMPLIANCE");
        User itops = new User("itops", encodedPassword, "ROLE_ITOPS");
        User sponsor = new User("sponsor", encodedPassword, "ROLE_SPONSOR");

        userRepository.saveAll(List.of(manager, compliance, itops, sponsor));
        log.info("Seeded 4 demo users: manager, compliance, itops, sponsor");
    }

    private List<LicensePolicy> seedPolicies() {
        log.info("Seeding license policies...");

        LicensePolicy office365 = new LicensePolicy("Microsoft Office 365", 100, 30, null);
        LicensePolicy creativeCloud = new LicensePolicy("Adobe Creative Cloud", 50, 45, null);
        LicensePolicy slackEnterprise = new LicensePolicy("Slack Enterprise", 200, 60, null);

        List<LicensePolicy> policies = policyRepository.saveAll(
                List.of(office365, creativeCloud, slackEnterprise));
        log.info("Seeded 3 license policies: Microsoft Office 365, Adobe Creative Cloud, Slack Enterprise");
        return policies;
    }

    private void seedAssets(List<LicensePolicy> policies) {
        log.info("Seeding assets...");

        LicensePolicy office365 = policies.get(0);
        LicensePolicy creativeCloud = policies.get(1);
        LicensePolicy slackEnterprise = policies.get(2);

        LocalDate today = LocalDate.now();

        Asset asset1 = new Asset("Office 365 Enterprise E3", "Productivity", "Engineering",
                today.plusMonths(6));
        asset1.setPolicy(office365);
        asset1.setStatus(AssetStatus.ACTIVE);

        Asset asset2 = new Asset("Office 365 Business Basic", "Productivity", "Operations",
                today.minusDays(15));
        asset2.setPolicy(office365);
        asset2.setStatus(AssetStatus.ACTIVE);

        Asset asset3 = new Asset("Adobe Photoshop CC", "Design", "Marketing",
                today.plusMonths(3));
        asset3.setPolicy(creativeCloud);
        asset3.setStatus(AssetStatus.ACTIVE);

        Asset asset4 = new Asset("Adobe Illustrator CC", "Design", "Marketing",
                today.minusMonths(2));
        asset4.setPolicy(creativeCloud);
        asset4.setStatus(AssetStatus.INACTIVE);

        Asset asset5 = new Asset("Slack Enterprise Grid", "Communication", "Engineering",
                today.plusMonths(9));
        asset5.setPolicy(slackEnterprise);
        asset5.setStatus(AssetStatus.ACTIVE);

        assetRepository.saveAll(List.of(asset1, asset2, asset3, asset4, asset5));
        log.info("Seeded 5 assets across Productivity, Design, and Communication categories");
    }

    private void seedInventoryRecords() {
        log.info("Seeding inventory records...");

        String uploadId = "SEED-UPLOAD-001";

        InventoryRecord rec1 = new InventoryRecord(uploadId, "Dell Latitude 5540", "SN-DELL-001", "alice@company.com");
        InventoryRecord rec2 = new InventoryRecord(uploadId, "MacBook Pro 16", "SN-MAC-002", "bob@company.com");
        InventoryRecord rec3 = new InventoryRecord(uploadId, "HP EliteBook 840", "SN-HP-003", "carol@company.com");
        InventoryRecord rec4 = new InventoryRecord(uploadId, "Lenovo ThinkPad X1", "SN-LEN-004", "dave@company.com");
        InventoryRecord rec5 = new InventoryRecord(uploadId, "Dell Monitor U2723QE", "SN-MON-005", "eve@company.com");
        InventoryRecord rec6 = new InventoryRecord(uploadId, "Cisco IP Phone 8845", "SN-CIS-006", "frank@company.com");
        InventoryRecord rec7 = new InventoryRecord(uploadId, "Logitech MX Keys", "SN-LOG-007", "grace@company.com");
        InventoryRecord rec8 = new InventoryRecord(uploadId, "Samsung SSD 870 EVO", "SN-SAM-008", "hank@company.com");
        InventoryRecord rec9 = new InventoryRecord(uploadId, "APC UPS 1500VA", "SN-APC-009", "irene@company.com");
        InventoryRecord rec10 = new InventoryRecord(uploadId, "Jabra Evolve2 75", "SN-JAB-010", "jack@company.com");

        inventoryRecordRepository.saveAll(List.of(
                rec1, rec2, rec3, rec4, rec5, rec6, rec7, rec8, rec9, rec10));
        log.info("Seeded 10 inventory records with status PENDING");
    }
}
