import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

/** POST /v1/sites/{siteId}/audits — Java 11+. Run: javac StartAudit.java && java StartAudit */
public class StartAudit {
  public static void main(String[] args) throws Exception {
    String apiKey = System.getenv("CRAWLCAT_API_KEY");
    if (apiKey == null || apiKey.isBlank()) {
      System.err.println("Set CRAWLCAT_API_KEY to your sd_live_ key");
      System.exit(1);
    }

    String siteId = System.getenv("CRAWLCAT_SITE_ID");
    if (siteId == null || siteId.isBlank()) {
      System.err.println("Set CRAWLCAT_SITE_ID to a site UUID from GET /v1/sites");
      System.exit(1);
    }

    String base = System.getenv().getOrDefault("CRAWLCAT_API_BASE", "https://api.crawl.cat/v1");
    if (base.endsWith("/")) {
      base = base.substring(0, base.length() - 1);
    }

    HttpClient client =
        HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(30)).build();

    HttpRequest request =
        HttpRequest.newBuilder()
            .uri(URI.create(base + "/sites/" + siteId + "/audits"))
            .timeout(Duration.ofSeconds(60))
            .header("Authorization", "Bearer " + apiKey)
            .header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString("{}"))
            .build();

    HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() < 200 || response.statusCode() >= 300) {
      System.err.println(response.body());
      System.exit(1);
    }
    System.out.println(response.body());
  }
}
