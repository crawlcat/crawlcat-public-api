import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

/** GET /v1/me — Java 11+. Run: javac GetAccount.java && java GetAccount */
public class GetAccount {
  public static void main(String[] args) throws Exception {
    String apiKey = System.getenv("CRAWLCAT_API_KEY");
    if (apiKey == null || apiKey.isBlank()) {
      System.err.println("Set CRAWLCAT_API_KEY to your sd_live_ key");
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
            .uri(URI.create(base + "/me"))
            .timeout(Duration.ofSeconds(60))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();

    HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() < 200 || response.statusCode() >= 300) {
      System.err.println(response.body());
      System.exit(1);
    }
    System.out.println(response.body());
  }
}
