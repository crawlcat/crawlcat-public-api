#!/usr/bin/env ruby
# frozen_string_literal: true

require "json"
require "net/http"
require "uri"

api_key = ENV.fetch("SPEECHDUB_API_KEY") do
  warn "Set SPEECHDUB_API_KEY to your sd_live_ key"
  exit 1
end

base = ENV.fetch("SPEECHDUB_API_BASE", "https://api.speechdub.com/v1").chomp("/")
uri = URI("#{base}/audio/speech")

body = {
  input: "This is a short synthesis test.",
  voice_id: "F1",
  language: "en"
}.to_json

req = Net::HTTP::Post.new(uri)
req["Authorization"] = "Bearer #{api_key}"
req["Content-Type"] = "application/json"
req["Idempotency-Key"] = "demo-speech-#{Time.now.to_i}"
req.body = body

res = Net::HTTP.start(uri.hostname, uri.port, use_ssl: uri.scheme == "https") do |http|
  http.request(req)
end

unless res.is_a?(Net::HTTPSuccess)
  warn res.body
  exit 1
end

data = JSON.parse(res.body)
summary = {
  audio_format: data["audio_format"],
  voice_id: data["voice_id"],
  language: data["language"],
  billed_credits: data["billed_credits"],
  speech_marks_count: (data["speech_marks"] || []).length,
  audio_base64_chars: (data["audio_data"] || "").length
}
puts JSON.pretty_generate(summary)
