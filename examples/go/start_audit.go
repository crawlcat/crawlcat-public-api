// POST /v1/sites/{siteId}/audits
//
// Run: go run start_audit.go
package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
)

func main() {
	apiKey := os.Getenv("CRAWLCAT_API_KEY")
	if apiKey == "" {
		fmt.Fprintln(os.Stderr, "Set CRAWLCAT_API_KEY to your sd_live_ key")
		os.Exit(1)
	}

	siteID := os.Getenv("CRAWLCAT_SITE_ID")
	if siteID == "" {
		fmt.Fprintln(os.Stderr, "Set CRAWLCAT_SITE_ID to a site UUID from GET /v1/sites")
		os.Exit(1)
	}

	base := os.Getenv("CRAWLCAT_API_BASE")
	if base == "" {
		base = "https://api.crawl.cat/v1"
	}

	req, err := http.NewRequest(
		http.MethodPost,
		strings.TrimRight(base, "/")+"/sites/"+siteID+"/audits",
		strings.NewReader("{}"),
	)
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

	fmt.Println(string(raw))
}
