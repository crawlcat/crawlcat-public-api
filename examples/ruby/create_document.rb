#!/usr/bin/env ruby
# frozen_string_literal: true

# POST /v1/documents — stdlib only (net/http, json)

require "json"
require "net/http"
require "uri"

api_key = ENV.fetch("SPEECHDUB_API_KEY") do
  warn "Set SPEECHDUB_API_KEY to your sd_live_ key"
  exit 1
end

base = ENV.fetch("SPEECHDUB_API_BASE", "https://api.speechdub.com/v1").chomp("/")
uri = URI("#{base}/documents")

body = {
  title: "API demo",
  language: "en",
  text: "Hello from the Speechdub API. This document appears in your library."
}.to_json

req = Net::HTTP::Post.new(uri)
req["Authorization"] = "Bearer #{api_key}"
req["Content-Type"] = "application/json"
req["Idempotency-Key"] = "demo-create-#{Time.now.to_i}"
req.body = body

res = Net::HTTP.start(uri.hostname, uri.port, use_ssl: uri.scheme == "https") do |http|
  http.request(req)
end

unless res.is_a?(Net::HTTPSuccess)
  warn res.body
  exit 1
end

puts JSON.pretty_generate(JSON.parse(res.body))
