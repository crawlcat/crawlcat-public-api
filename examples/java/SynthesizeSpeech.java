import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

/** POST /v1/audio/speech — prints raw JSON (decode audio_data in your app). */
public class SynthesizeSpeech {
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
        {"input":"This is a short synthesis test.","voice_id":"F1","language":"en"}
        """;

    HttpClient client =
        HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(30)).build();

    HttpRequest request =
        HttpRequest.newBuilder()
            .uri(URI.create(base + "/audio/speech"))
            .timeout(Duration.ofSeconds(120))
            .header("Authorization", "Bearer " + apiKey)
            .header("Content-Type", "application/json")
            .header("Idempotency-Key", "demo-speech-" + System.currentTimeMillis())
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

    HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() < 200 || response.statusCode() >= 300) {
      System.err.println(response.body());
      System.exit(1);
    }
    // Truncate huge base64 in the terminal; parse JSON in production code.
    String out = response.body();
    if (out.length() > 500) {
      System.out.println(out.substring(0, 500) + "... (truncated)");
    } else {
      System.out.println(out);
    }
  }
}
