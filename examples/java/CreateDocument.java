import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

/** POST /v1/documents — Java 11+. Run: javac CreateDocument.java && java CreateDocument */
public class CreateDocument {
  public static void main(String[] args) throws Exception {
    String apiKey = System.getenv("SPEECHDUB_API_KEY");
    if (apiKey == null || apiKey.isBlank()) {
      System.err.println("Set SPEECHDUB_API_KEY to your sd_live_ key");
      System.exit(1);
    }

    String base = System.getenv().getOrDefault("SPEECHDUB_API_BASE", "https://api.speechdub.com/v1");
    if (base.endsWith("/")) {
      base = base.substring(0, base.length() - 1);
    }

    String body =
        """
        {"title":"API demo","language":"en","text":"Hello from the Speechdub API. This document appears in your library."}
        """;

    HttpClient client =
        HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(30)).build();

    HttpRequest request =
        HttpRequest.newBuilder()
            .uri(URI.create(base + "/documents"))
            .timeout(Duration.ofSeconds(60))
            .header("Authorization", "Bearer " + apiKey)
            .header("Content-Type", "application/json")
            .header("Idempotency-Key", "demo-create-" + System.currentTimeMillis())
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

    HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() < 200 || response.statusCode() >= 300) {
      System.err.println(response.body());
      System.exit(1);
    }
    System.out.println(response.body());
  }
}
