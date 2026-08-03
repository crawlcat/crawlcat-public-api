// POST /v1/sites
//
// Run: go run import_site.go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	apiKey := os.Getenv("CRAWLCAT_API_KEY")
	if apiKey == "" {
		fmt.Fprintln(os.Stderr, "Set CRAWLCAT_API_KEY to your sd_live_ key")
		os.Exit(1)
	}

	siteURL := os.Getenv("CRAWLCAT_SITE_URL")
	if siteURL == "" {
		siteURL = "https://example.com"
	}

	base := os.Getenv("CRAWLCAT_API_BASE")
	if base == "" {
		base = "https://api.crawl.cat/v1"
	}

	body, _ := json.Marshal(map[string]string{"url": siteURL})

	req, err := http.NewRequest(http.MethodPost, base+"/sites", bytes.NewReader(body))
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+apiKey)
	req.Header.Set("Content-Type", "application/json")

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
