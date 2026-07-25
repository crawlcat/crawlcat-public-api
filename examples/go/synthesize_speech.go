// POST /v1/audio/speech — prints metadata only.
//
// Run: go run synthesize_speech.go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"
)

func main() {
	apiKey := os.Getenv("SPEECHDUB_API_KEY")
	if apiKey == "" {
		fmt.Fprintln(os.Stderr, "Set SPEECHDUB_API_KEY to your sd_live_ key")
		os.Exit(1)
	}

	base := os.Getenv("SPEECHDUB_API_BASE")
	if base == "" {
		base = "https://api.speechdub.com/v1"
	}

	body, _ := json.Marshal(map[string]string{
		"input":    "This is a short synthesis test.",
		"voice_id": "F1",
		"language": "en",
	})

	req, err := http.NewRequest(http.MethodPost, base+"/audio/speech", bytes.NewReader(body))
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+apiKey)
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Idempotency-Key", fmt.Sprintf("demo-speech-%d", time.Now().Unix()))

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()

	raw, _ := io.ReadAll(res.Body)
	if res.StatusCode < 200 || res.StatusCode >= 300 {
		fmt.Fprintln(os.Stderr, string(raw))
		os.Exit(1)
	}

	var data map[string]any
	_ = json.Unmarshal(raw, &data)

	summary := map[string]any{
		"audio_format":         data["audio_format"],
		"voice_id":             data["voice_id"],
		"language":             data["language"],
		"billed_credits":       data["billed_credits"],
		"speech_marks_count":   len(asSlice(data["speech_marks"])),
		"audio_base64_chars":   len(asString(data["audio_data"])),
	}
	out, _ := json.MarshalIndent(summary, "", "  ")
	fmt.Println(string(out))
}

func asSlice(v any) []any {
	s, _ := v.([]any)
	if s == nil {
		return []any{}
	}
	return s
}

func asString(v any) string {
	s, _ := v.(string)
	return s
}
