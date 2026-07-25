// POST /v1/documents
//
// Run: go run create_document.go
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
		"title":    "API demo",
		"language": "en",
		"text":     "Hello from the Speechdub API. This document appears in your library.",
	})

	req, err := http.NewRequest(http.MethodPost, base+"/documents", bytes.NewReader(body))
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+apiKey)
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Idempotency-Key", fmt.Sprintf("demo-create-%d", time.Now().Unix()))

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

	var pretty bytes.Buffer
	_ = json.Indent(&pretty, raw, "", "  ")
	fmt.Println(pretty.String())
}
