#!/usr/bin/env ruby
# frozen_string_literal: true

# POST /v1/sites — stdlib only (net/http, json)

require "json"
require "net/http"
require "uri"

api_key = ENV.fetch("CRAWLCAT_API_KEY") do
  warn "Set CRAWLCAT_API_KEY to your sd_live_ key"
  exit 1
end

site_url = ENV.fetch("CRAWLCAT_SITE_URL", "https://example.com")
base = ENV.fetch("CRAWLCAT_API_BASE", "https://api.crawl.cat/v1").chomp("/")
uri = URI("#{base}/sites")

body = { url: site_url }.to_json

req = Net::HTTP::Post.new(uri)
req["Authorization"] = "Bearer #{api_key}"
req["Content-Type"] = "application/json"
req.body = body

res = Net::HTTP.start(uri.hostname, uri.port, use_ssl: uri.scheme == "https") do |http|
  http.request(req)
end

unless res.is_a?(Net::HTTPSuccess)
  warn res.body
  exit 1
end

puts JSON.pretty_generate(JSON.parse(res.body))
