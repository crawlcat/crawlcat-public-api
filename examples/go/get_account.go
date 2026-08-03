// GET /v1/me
//
// Run: go run get_account.go
package main

import (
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

	base := os.Getenv("CRAWLCAT_API_BASE")
	if base == "" {
		base = "https://api.crawl.cat/v1"
	}

	req, err := http.NewRequest(http.MethodGet, base+"/me", nil)
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+apiKey)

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
