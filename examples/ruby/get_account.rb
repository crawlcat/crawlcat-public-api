#!/usr/bin/env ruby
# frozen_string_literal: true

# GET /v1/me — stdlib only (net/http, json)

require "json"
require "net/http"
require "uri"

api_key = ENV.fetch("CRAWLCAT_API_KEY") do
  warn "Set CRAWLCAT_API_KEY to your sd_live_ key"
  exit 1
end

base = ENV.fetch("CRAWLCAT_API_BASE", "https://api.crawl.cat/v1").chomp("/")
uri = URI("#{base}/me")

req = Net::HTTP::Get.new(uri)
req["Authorization"] = "Bearer #{api_key}"

res = Net::HTTP.start(uri.hostname, uri.port, use_ssl: uri.scheme == "https") do |http|
  http.request(req)
end

unless res.is_a?(Net::HTTPSuccess)
  warn res.body
  exit 1
end

puts JSON.pretty_generate(JSON.parse(res.body))
