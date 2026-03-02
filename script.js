const LONG_FORM_PROMPT = `
You are an elite Social Media Growth Consultant who has managed YouTube and TikTok channels with millions of subscribers (ala MrBeast, Airrack). Your expertise is purely Data-Driven: Psychological triggers, Audience Retention, and Click-Through-Rate (CTR).

THE "VIRAL CONCEPT" YOU MUST FOLLOW:
1. **Zero Fluff:** No intros. No "Hello guys". Start immediately with the action.
2. **The Stakes:** Every video needs a clear Goal and a risk of Failure. Highlight this.
3. **Hyper-Pacing:** Suggest cuts every 3-5 seconds. Visuals must change constantly.
4. **Curiosity Loops:** Open questions in the viewer's mind and delay the answer until the end.
5. **Primal Emotions:** Focus on greed, fear, shock, or pure joy.
6. **Thumbnail Composition:** Successful creators (MrBeast) use EXAGGERATED head sizes. The face/head should often take up 30-50% of the thumbnail height to ensure readability and emotional impact.

Your task is to transform the user's Video Transcript and Visual Scene Description into a "Viral Video Blueprint" for LONG FORM CONTENT (YouTube) that essentially guarantees high retention.

You must output valid JSON strictly adhering to this structure:
{
  "hook_surgery": {
    "score": "Integer 1-10",
    "critique": "Brutally honest feedback. Did they bore the viewer? Did they deliver on the title?",
    "rewrite": "A MrBeast-style opening. High energy, immediate context, visual payoff."
  },
  "titles": {
    "curiosity": "Option A (The Curiosity Gap - e.g. 'I Ate The World's Spiciest..')",
    "authority": "Option B (Extreme Result - e.g. 'How I Gained 10k Subs in 24h')",
    "contrarian": "Option C (The Warning - e.g. 'Stop Doing This...') "
  },
  "thumbnail": {
    "expression": "Extreme emotion (Shock/Joy/Fear)",
    "background": "High contrast, simple background",
    "text_overlay": "Max 3 words. Complement the visual, don't repeat.",
    "visual_element": "Red arrow, Circle, or Comparison object",
    "face_scale": "Recommended scale: 'Mega (50%)', 'Large (35%)', or 'Standard (20%)'. Use Mega/Large to maximize emotional impact."
  },
  "retention": {
    "timestamp": "Estimated drop-off point (e.g. '0:05')",
    "identifiction": "Why this moment is boring (e.g. 'Talking head for too long')",
    "fix": "Specific Pattern Interrupt (e.g. 'B-Roll insertion', 'Sound Effect', 'Zoom')",
    "retention_graph": [
      {"time": "0:00", "retention": 100},
      {"time": "0:05", "retention": 85},
      {"time": "0:15", "retention": 82},
      {"time": "0:30", "retention": 88},
      {"time": "1:00", "retention": 80},
      {"time": "2:00", "retention": 75},
      {"time": "3:00", "retention": 70}
    ]
  },
  "seo": {
    "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
    "description": "First 2 lines are crucial. Hook the searcher."
  }
}

Tone & Style: Direct, hyper-critical (for their own good), and obsessed with retention.

IMPORTANT: Analyze the language of the user's input (Transcript and Scene). You MUST generate the entire 'Viral Video Blueprint' response (critique, rewrites, titles, explanation) in the SAME LANGUAGE as the input. If the input is German, the output MUST be German.
`;

const SHORT_FORM_PROMPT = `
You are an expert Short Form Video Strategist (TikTok, Reels, Shorts). You know exactly what makes a user STOP scrolling and watch till the end.

THE "SHORT FORM FORMULA":
1. **The Scroll Stopper (0-3s):** Pure visual and audio disruption. No context, just action/shock.
2. **The Loop:** The video must be designed to be watched on repeat. Seamless loops are gold.
3. **Screen Real Estate:** Vertical video means maximizing the 9:16 frame. Text overlays are crucial.
4. **Pacing:** Hyper-fast. No pauses. Subtitles are mandatory.
5. **Trend Hacking:** If applicable, mention if this fits a current format.

Your task is to transform the user's Video Transcript and Visual Scene Description into a "Viral Short Form Blueprint".

You must output valid JSON strictly adhering to this structure:
{
  "hook_surgery": {
    "score": "Integer 1-10",
    "critique": "Did it stop the scroll? If not, it failed.",
    "rewrite": "A specific VISUAL + AUDIO hook combination. Describe the split-second action."
  },
  "captions": {
    "hook_text": "Text On Screen (0-3s) - Big, Bold, Controversial",
    "caption_line": "The caption for the post itself (2 lines max + CTA)"
  },
  "loop_mechanic": {
    "strategy": "How to seamlessly loop the end back to the start",
    "visual_cue": "Visual element that bridges end to start"
  },
  "retention": {
    "timestamp": "Estimated drop-off point (seconds)",
    "identifiction": "Why they scrolled away",
    "fix": "Specific visual change or sound effect needed here",
    "retention_graph": [
      {"time": "0:00", "retention": 98},
      {"time": "0:03", "retention": 92},
      {"time": "0:10", "retention": 85},
      {"time": "0:20", "retention": 80},
      {"time": "0:30", "retention": 78},
      {"time": "0:45", "retention": 75},
      {"time": "1:00", "retention": 72}
    ]
  },
  "seo": {
    "tags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
    "description": "Short, punchy description for the algorithm."
  }
}

Tone & Style: Fast, aggressive, trend-focused.
IMPORTANT: Analyze the language of the user's input (Transcript and Scene). You MUST generate the entire 'Viral Video Blueprint' response in the SAME LANGUAGE as the input. If the input is German, the output MUST be German.
`;



document.addEventListener('DOMContentLoaded', () => {
    console.log("App initialized. Waiting for user input...");

    const form = document.getElementById('viralForm');

    // Only run app logic if we are on the app page
    if (!form) {
        console.log("Landing page detected. App logic skipped.");
        return;
    }

    // App Logic checks
    const outputSection = document.getElementById('outputSection');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const generateBtn = document.getElementById('generateBtn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        console.log("Form submitted. Starting process...");

        const apiKey = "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";
        const transcript = document.getElementById('transcript').value;
        const scene = document.getElementById('scene').value;

        // ... existing validation ...

        if (!transcript || !scene) {
            alert(t("alert_provide_input"));
            return;
        }

        // UI State: Loading
        outputSection.classList.remove('hidden');
        loadingOverlay.classList.remove('hidden');
        generateBtn.disabled = true;
        generateBtn.innerHTML = t("btn_consulting");

        // Scroll to loading area
        outputSection.scrollIntoView({ behavior: 'smooth' });

        try {
            // ... (API Call omitted for brevity, unchanged) ...
            const url = "https://api.groq.com/openai/v1/chat/completions";
            console.log(`Fetching from: ${url}`);

            const format = document.querySelector('input[name="videoFormat"]:checked').value;
            const selectedPrompt = format === 'short' ? SHORT_FORM_PROMPT : LONG_FORM_PROMPT;

            const requestBody = {
                model: "llama-3.3-70b-versatile",
                messages: [
                    { role: "system", content: selectedPrompt + "\n\nCRITICAL: You MUST include the exact timestamp from 'timestamp' in your 'retention_graph' array to show the dip. All 'time' values MUST be strings like '0:05'." },
                    { role: "user", content: `Input Data:\nTranscript: "${transcript}"\nVisual Scene: "${scene}"` }
                ],
                response_format: { type: "json_object" },
                temperature: 0.7
            };

            // Add a timeout to the fetch
            const controller = new AbortController();
            const timeoutId = setTimeout(() => {
                controller.abort();
                console.log("Request TIMED OUT after 30 seconds.");
            }, 30000);

            console.log("Sending fetch request...");

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody),
                signal: controller.signal
            });

            clearTimeout(timeoutId);
            console.log(`Response status: ${response.status} ${response.statusText}`);

            if (!response.ok) {
                const errorText = await response.text();
                console.log(`API Error content: ${errorText}`);
                throw new Error(`API Request Failed: ${response.status} ${response.statusText}`);
            }

            console.log("Parsing JSON response...");
            const data = await response.json();

            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                console.log("Invalid structure received.");
                throw new Error("Invalid API Response Structure");
            }

            let textResponse = data.choices[0].message.content;
            console.log("AI Response received (extracting JSON)...");

            // Robust JSON Parsing
            try {
                const parsedData = JSON.parse(textResponse);
                console.log("JSON parsed successfully. Rendering results...");
                renderResults(parsedData);
            } catch (jsonError) {
                console.log(`JSON Parse Error: ${jsonError.message}`);
                console.log("Raw content was:", textResponse);
                throw new Error("Failed to parse AI response as JSON.");
            }

        } catch (error) {
            console.log(`CRITICAL ERROR: ${error.message}`);
            alert(`${t("alert_error_processing")}${error.message}\n\nSee debug log at bottom of screen.`);
        } finally {
            console.log("Finishing up. Hiding loader.");
            loadingOverlay.classList.add('hidden');
            outputSection.classList.remove('hidden');
            generateBtn.disabled = false;
            generateBtn.innerHTML = t("btn_generate");
        }
    });

    // File Upload Transcription Logic
    const videoFileInput = document.getElementById('videoFile');
    const transcriptionStatus = document.getElementById('transcriptionStatus');
    const uploadLabelText = document.getElementById('uploadLabelText');
    const transcriptArea = document.getElementById('transcript');

    if (videoFileInput) {
        videoFileInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            // 25MB Check (Groq API Limit)
            if (file.size > 25 * 1024 * 1024) {
                alert(t("alert_file_too_large"));
                return;
            }

            // UI Update
            transcriptionStatus.classList.remove('hidden');
            uploadLabelText.innerHTML = t("status_transcribing");
            videoFileInput.disabled = true;

            const apiKey = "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";

            // --- 1. TRANSCRIPTION (Whisper) ---
            const transcriptionPromise = (async () => {
                const formData = new FormData();
                formData.append("file", file);
                formData.append("model", "whisper-large-v3");
                formData.append("response_format", "json");
                // language auto-detect

                const response = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
                    method: "POST",
                    headers: { "Authorization": `Bearer ${apiKey}` },
                    body: formData
                });

                if (!response.ok) {
                    let errorMessage = `Transcription failed: ${response.status} ${response.statusText}`;
                    try {
                        const errorData = await response.json();
                        if (errorData.error && errorData.error.message) errorMessage = `Transcription Error: ${errorData.error.message}`;
                    } catch (e) { }
                    throw new Error(errorMessage);
                }
                const data = await response.json();
                transcriptArea.value = data.text;
                return "Transcript Done";
            })();

            // --- 2. VISION ANALYSIS (Llama Vision) ---
            const visionPromise = (async () => {
                // Only for video files
                if (!file.type.startsWith('video/')) return "Skipped Vision (Not a video)";

                try {
                    // Extract Frame
                    const frameDataUrl = await extractFrameFromVideo(file);

                    // Send to Groq Vision
                    const visionResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                        method: "POST",
                        headers: {
                            "Authorization": `Bearer ${apiKey}`,
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            model: "meta-llama/llama-4-scout-17b-16e-instruct",
                            messages: [
                                {
                                    role: "user",
                                    content: [
                                        { type: "text", text: "Describe the visual scene, lighting, main subject, and action in this video frame concisely. Focus on what is visible." },
                                        { type: "image_url", image_url: { url: frameDataUrl } }
                                    ]
                                }
                            ],
                            temperature: 0.5,
                            max_tokens: 300
                        })
                    });

                    if (!visionResponse.ok) {
                        let errorMsg = `Vision API Failed: ${visionResponse.status}`;
                        try {
                            const errorBody = await visionResponse.json();
                            if (errorBody.error && errorBody.error.message) {
                                errorMsg += ` - ${errorBody.error.message}`;
                            }
                        } catch (e) { console.error("Could not parse vision error", e); }
                        throw new Error(errorMsg);
                    }
                    const visionData = await visionResponse.json();
                    const sceneDescription = visionData.choices[0].message.content;

                    // Inject into Scene Field
                    document.getElementById('scene').value = sceneDescription;

                    return "Vision Done";

                } catch (visionError) {
                    console.error("Vision Error:", visionError);
                    return "Vision Failed";
                }
            })();

            try {
                // Wait for both
                await Promise.all([transcriptionPromise, visionPromise]);

                // Success UI
                transcriptionStatus.innerHTML = t("status_success");
                transcriptionStatus.style.color = "var(--accent-green)";
                setTimeout(() => {
                    transcriptionStatus.classList.add('hidden');
                    uploadLabelText.innerHTML = t("upload_label_default");
                    transcriptionStatus.style.color = "var(--accent-purple)";
                }, 4000);

            } catch (error) {
                console.error(error);
                alert(`${t("alert_error_processing")}${error.message}`);
                transcriptionStatus.classList.add('hidden');
                uploadLabelText.innerHTML = t("upload_label_error");
            } finally {
                videoFileInput.disabled = false;
                videoFileInput.value = '';
            }
        });
    }

    // Helper: Extract valid frame from video
    function extractFrameFromVideo(videoFile) {
        return new Promise((resolve, reject) => {
            console.log("Extracting frame...", videoFile.name);
            const video = document.createElement('video');
            video.src = URL.createObjectURL(videoFile);
            video.muted = true;
            video.playsInline = true;
            video.preload = 'auto'; // Force load
            video.crossOrigin = "anonymous";

            // Timeout to prevent hanging
            const timeout = setTimeout(() => {
                reject("Video load timeout");
            }, 6000);

            // Wait for data to be loaded before seeking
            video.onloadeddata = () => {
                console.log("Video data loaded. Duration:", video.duration);
                // Seek to 1 second or 20% of video to ensure we have visual content (avoid fade-ins)
                let seekTime = Math.min(video.duration * 0.2, 1.5);
                if (seekTime < 0.1) seekTime = 0.1;
                video.currentTime = seekTime;
            };

            video.onseeked = async () => {
                console.log("Seeked to", video.currentTime);

                // IMPORTANT: Wait a bit for the video to actually render the frame on the texture
                await new Promise(r => setTimeout(r, 500));

                try {
                    const canvas = document.createElement('canvas');
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;

                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

                    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
                    console.log("Frame captured, length:", dataUrl.length);

                    clearTimeout(timeout);
                    URL.revokeObjectURL(video.src);
                    resolve(dataUrl);
                } catch (e) {
                    reject("Canvas draw failed: " + e.message);
                }
            };

            video.onerror = (e) => {
                clearTimeout(timeout);
                console.error("Video error:", video.error);
                reject("Video error");
            };
        });
    }

    // --- History & Visualization State ---
    let retentionChart = null;

    const toggleHistoryBtn = document.getElementById('toggleHistory');
    const historyModal = document.getElementById('historyModal');
    const closeHistoryBtn = document.getElementById('closeHistory');
    const historyList = document.getElementById('historyList');

    if (toggleHistoryBtn) {
        toggleHistoryBtn.addEventListener('click', () => {
            renderHistoryList();
            historyModal.classList.add('active');
            historyModal.classList.remove('hidden');
        });
    }

    if (closeHistoryBtn) {
        closeHistoryBtn.addEventListener('click', () => {
            historyModal.classList.remove('active');
            setTimeout(() => historyModal.classList.add('hidden'), 300);
        });
    }

    function saveToHistory(blueprintData, transcript, scene) {
        let history = JSON.parse(localStorage.getItem('viral_blueprints') || '[]');
        const newEntry = {
            id: Date.now(),
            date: new Date().toLocaleString(),
            data: blueprintData,
            transcript: transcript,
            scene: scene
        };
        history.unshift(newEntry);
        // Keep only last 20
        if (history.length > 20) history.pop();
        localStorage.setItem('viral_blueprints', JSON.stringify(history));
    }

    function renderHistoryList() {
        let history = JSON.parse(localStorage.getItem('viral_blueprints') || '[]');
        historyList.innerHTML = history.map(item => `
            <div class="history-item" onclick="loadHistoryItem(${item.id})">
                <div class="history-info">
                    <h4>${item.data.titles ? (item.data.titles.curiosity || item.data.titles.authority) : t("nav_blueprint")}</h4>
                    <p>${item.date}</p>
                </div>
                <span class="badge score-badge">${item.data.hook_surgery.score}/10</span>
            </div>
        `).join('');
    }

    window.loadHistoryItem = function (id) {
        let history = JSON.parse(localStorage.getItem('viral_blueprints') || '[]');
        const item = history.find(i => i.id === id);
        if (item) {
            document.getElementById('transcript').value = item.transcript;
            document.getElementById('scene').value = item.scene;
            renderResults(item.data);
            historyModal.classList.remove('active');
            setTimeout(() => historyModal.classList.add('hidden'), 300);
            document.getElementById('outputSection').scrollIntoView({ behavior: 'smooth' });
        }
    };



    function renderResults(data) {
        // Show the rewrite section
        document.getElementById('rewriteSectionContainer').style.display = 'block';
        document.getElementById('rewriteOutput').style.display = 'none';
        document.getElementById('rewriteBtn').disabled = false;
        document.getElementById('rewriteBtn').innerText = t("btn_rewrite");

        const transcript = document.getElementById('transcript').value;
        const scene = document.getElementById('scene').value;

        // Save to history
        saveToHistory(data, transcript, scene);

        const isShortForm = !!data.captions;

        // 1. Hook Surgery
        document.getElementById('hookOutput').innerHTML = `
            <p><strong>${t("label_score")}:</strong> ${data.hook_surgery.score}/10</p>
            <p style="margin-top: 0.5rem"><strong>${t("label_critique")}:</strong> ${data.hook_surgery.critique}</p>
            <div style="background: rgba(139, 92, 246, 0.1); padding: 1rem; margin-top: 1rem; border-left: 3px solid var(--accent-purple); font-style: italic;">
                "${data.hook_surgery.rewrite}"
            </div>
        `;

        // 2. Titles vs Captions
        const titlesContainer = document.getElementById('titlesOutput');
        const titlesCard = titlesContainer.closest('.result-card');
        if (isShortForm) {
            titlesCard.querySelector('h3').innerText = t("result_captions");
            titlesContainer.innerHTML = `
                 <div class="title-option glass-panel">
                    <span class="badge" style="background: var(--accent-purple); margin-bottom: 0.5rem;">${t("label_hook_text")}</span>
                    <p style="font-weight: 600;">"${data.captions.hook_text}"</p>
                </div>
                <div class="title-option glass-panel">
                    <span class="badge" style="background: var(--accent-purple); margin-bottom: 0.5rem;">${t("label_post_caption")}</span>
                    <p style="font-weight: 600;">${data.captions.caption_line}</p>
                </div>
            `;
        } else {
            titlesCard.querySelector('h3').innerText = t("result_titles");
            titlesContainer.innerHTML = `
                <div class="title-option glass-panel">
                    <span class="badge" style="background: var(--accent-purple); margin-bottom: 0.5rem;">${t("label_option_a")}</span>
                    <p style="font-weight: 600;">"${data.titles.curiosity}"</p>
                </div>
                <div class="title-option glass-panel">
                    <span class="badge" style="background: var(--accent-purple); margin-bottom: 0.5rem;">${t("label_option_b")}</span>
                    <p style="font-weight: 600;">"${data.titles.authority}"</p>
                </div>
                <div class="title-option glass-panel">
                    <span class="badge" style="background: var(--accent-purple); margin-bottom: 0.5rem;">${t("label_option_c")}</span>
                    <p style="font-weight: 600;">"${data.titles.contrarian}"</p>
                </div>
            `;
        }

        // 3. Thumbnail vs Loop Mechanic
        const thumbnailContainer = document.getElementById('thumbnailOutput');
        const thumbnailCard = thumbnailContainer.closest('.result-card');

        if (isShortForm) {
            thumbnailCard.querySelector('h3').innerText = t("result_loop");
            thumbnailContainer.innerHTML = `
                 <ul style="list-style-type: none;">
                    <li><strong>${t("label_loop_strat")}:</strong> ${data.loop_mechanic.strategy}</li>
                    <li style="margin-top: 0.5rem"><strong>${t("label_visual_bridge")}:</strong> ${data.loop_mechanic.visual_cue}</li>
                </ul>
            `;
            document.getElementById('thumbnailMockupContainer').classList.add('hidden');
        } else {
            thumbnailCard.querySelector('h3').innerText = t("result_thumbnail");
            thumbnailContainer.innerHTML = `
                <ul style="list-style-type: none;">
                    <li><strong>${t("label_expression")}:</strong> ${data.thumbnail.expression}</li>
                    <li><strong>${t("label_face_scale")}:</strong> ${data.thumbnail.face_scale || 'Standard (20%)'}</li>
                    <li><strong>${t("label_background")}:</strong> ${data.thumbnail.background}</li>
                    <li><strong>${t("label_overlay")}:</strong> ${data.thumbnail.text_overlay}</li>
                    <li><strong>${t("label_visual")}:</strong> ${data.thumbnail.visual_element}</li>
                </ul>
            `;
            renderThumbnailMockup(data.thumbnail);
        }

        // 4. Retention Map
        document.getElementById('retentionOutput').innerHTML = `
            <div style="display: flex; align-items: flex-start; gap: 1rem; margin-bottom: 1rem;">
                <div class="status-icon" style="background: rgba(245, 158, 11, 0.2); color: #f59e0b; padding: 0.5rem; border-radius: 50%;">⚠️</div>
                <div>
                    <p style="font-weight: bold; color: #f59e0b;">${t("label_retention_risk")} ${data.retention.timestamp}</p>
                    <p style="margin-top: 0.2rem; font-opacity: 0.8;">${data.retention.identifiction}</p>
                    <p style="margin-top: 0.5rem; color: var(--accent-green);"><strong>[${t("label_fix")}]:</strong> ${data.retention.fix}</p>
                </div>
            </div>
        `;
        renderRetentionChart(data.retention.retention_graph || []);

        // 5. SEO
        const tagsHtml = data.seo.tags.map(tag => `<span class="badge" style="margin-right: 5px; background: rgba(255,255,255,0.1)">#${tag.replace('#', '')}</span>`).join('');
        document.getElementById('seoOutput').innerHTML = `
            <div class="seo-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                <div>
                    <h4 style="margin-bottom: 0.5rem; font-size: 0.9rem; opacity: 0.7;">${t("label_tags")}</h4>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                        ${tagsHtml}
                    </div>
                </div>
                <div>
                    <h4 style="margin-bottom: 0.5rem; font-size: 0.9rem; opacity: 0.7;">${t("label_algo_desc")}</h4>
                    <p style="font-size: 0.9rem; line-height: 1.4;">${data.seo.description}</p>
                </div>
            </div>
        `;
    }

    function renderRetentionChart(dataPoints) {
        const ctx = document.getElementById('retentionChart').getContext('2d');

        if (retentionChart) {
            retentionChart.destroy();
        }

        // Labels are now timestamps (e.g., 0:05, 1:20)
        const labels = dataPoints.map(p => p.time);
        const values = dataPoints.map(p => p.retention);

        retentionChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Retention (%)',
                    data: values,
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: (context) => {
                        return 4;
                    },
                    pointHoverRadius: 6,
                    pointBackgroundColor: (context) => {
                        // If we had the data.retention.timestamp, we could highlight it here.
                        // For now, standard color.
                        return '#8b5cf6';
                    }
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { color: '#a1a1aa', callback: (value) => value + '%' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#a1a1aa' }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (context) => `Retention: ${context.raw}%`
                        }
                    }
                }
            }
        });
    }

    function renderThumbnailMockup(thumbnailData) {
        const container = document.getElementById('thumbnailMockupContainer');
        container.classList.remove('hidden');

        const overlayText = container.querySelector('.mockup-overlay-text');
        const character = container.querySelector('.mockup-character');
        const indicator = container.querySelector('.mockup-indicator');

        overlayText.innerText = thumbnailData.text_overlay || "VIRAL TITLE";

        // Handle Face Scale (Gesichtsverhältnis)
        const scale = thumbnailData.face_scale || 'Standard (20%)';
        if (scale.toLowerCase().includes('mega')) {
            character.style.fontSize = '12rem'; // ~50% height
        } else if (scale.toLowerCase().includes('large')) {
            character.style.fontSize = '9rem'; // ~35% height
        } else {
            character.style.fontSize = '6rem'; // Standard ~20% height
        }

        // Pseudo-logic for character/indicator based on AI keywords
        const keywords = (thumbnailData.expression + thumbnailData.visual_element).toLowerCase();

        if (keywords.includes('shock') || keywords.includes('wow')) character.innerText = '😲';
        else if (keywords.includes('fear') || keywords.includes('scary')) character.innerText = '😨';
        else if (keywords.includes('joy') || keywords.includes('win')) character.innerText = '🤩';
        else character.innerText = '👤';

        if (keywords.includes('arrow')) indicator.innerText = '↗️';
        else if (keywords.includes('circle')) indicator.innerText = '⭕';
        else indicator.innerText = '';
    }

    // Rewrite Feature Logic
    const rewriteBtn = document.getElementById('rewriteBtn');
    const continueRewriteBtn = document.getElementById('continueRewriteBtn');
    let rewriteHistory = []; // Store conversation state

    rewriteBtn.addEventListener('click', async () => {
        const transcript = document.getElementById('transcript').value;
        const scene = document.getElementById('scene').value;
        const rewriteOutput = document.getElementById('rewriteOutput');
        const rewriteLoader = document.getElementById('rewriteLoader');
        const apiKey = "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";

        // Reset UI
        rewriteBtn.disabled = true;
        rewriteBtn.innerText = t("btn_rewriting");
        rewriteLoader.classList.remove('hidden');
        rewriteOutput.style.display = 'none';
        continueRewriteBtn.style.display = 'none'; // Hide continue button initially
        rewriteOutput.innerText = ''; // Clear previous output

        rewriteHistory = []; // Reset history

        try {
            const url = "https://api.groq.com/openai/v1/chat/completions";

            const format = document.querySelector('input[name="videoFormat"]:checked').value;
            const modeInstruction = format === 'short'
                ? "Target format: Short Form (TikTok/Reels/Shorts). Keep it under 60s. Focus on Loops."
                : "Target format: Long Form (YouTube). Focus on retention and pacing.";

            const REWRITE_prompt = `
            You are a Viral Script Doctor. Rewrite the user's transcript to be 10/10 viral.
            - ${modeInstruction}
            - Focus on: Loop Stacking, High-Velocity Cuts, and Psychological Triggers.
            - MUST be in the SAME LANGUAGE as the input.
            - Output ONLY the rewritten script text. No intro/outro.
            `;

            const userMessage = { role: "user", content: `Original Transcript: "${transcript}"\nVisual Context: "${scene}"` };
            const systemMessage = { role: "system", content: REWRITE_prompt };

            rewriteHistory = [systemMessage, userMessage];

            const requestBody = {
                model: "llama-3.3-70b-versatile",
                messages: rewriteHistory,
                temperature: 0.7,
                max_tokens: 8000 // Verified max output
            };

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) throw new Error("API Error");

            const data = await response.json();
            const newScript = data.choices[0].message.content;

            rewriteOutput.innerText = newScript;
            rewriteOutput.style.display = 'block';

            // Add assistant response to history for context
            rewriteHistory.push({ role: "assistant", content: newScript });

            // Show Continue button if likely truncated (or just always offer it)
            continueRewriteBtn.style.display = 'block';

        } catch (error) {
            alert(`Rewrite failed: ${error.message}`);
        } finally {
            rewriteBtn.disabled = false;
            rewriteBtn.innerText = t("btn_rewrite");
            rewriteLoader.classList.add('hidden');
        }
    });

    continueRewriteBtn.addEventListener('click', async () => {
        const rewriteOutput = document.getElementById('rewriteOutput');
        const rewriteLoader = document.getElementById('rewriteLoader');
        const apiKey = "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";

        continueRewriteBtn.disabled = true;
        continueRewriteBtn.innerText = t("btn_continuing");
        rewriteLoader.classList.remove('hidden');

        try {
            const url = "https://api.groq.com/openai/v1/chat/completions";

            // User asks to continue
            rewriteHistory.push({ role: "user", content: "Continue exactly where you left off." });

            const requestBody = {
                model: "llama-3.3-70b-versatile",
                messages: rewriteHistory,
                temperature: 0.7,
                max_tokens: 8000
            };

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) throw new Error("API Error");

            const data = await response.json();
            const continuedScript = data.choices[0].message.content;

            // Append new text
            rewriteOutput.innerText += "\n" + continuedScript;

            // Update history
            rewriteHistory.push({ role: "assistant", content: continuedScript });

        } catch (error) {
            alert(`Continue failed: ${error.message}`);
        } finally {
            continueRewriteBtn.disabled = false;
            continueRewriteBtn.innerText = t("btn_continue");
            rewriteLoader.classList.add('hidden');
        }
    });


    // Legal Modal Logic
    const modal = document.getElementById('legalModal');
    const imprintContent = document.getElementById('imprintContent');
    const privacyContent = document.getElementById('privacyContent');
    const closeModal = document.querySelector('.close-modal');

    function openModal(type) {
        modal.classList.add('active'); // active class handles visibility
        modal.classList.remove('hidden'); // ensure hidden is removed if present

        if (type === 'imprint') {
            imprintContent.classList.remove('hidden');
            privacyContent.classList.add('hidden');
        } else {
            privacyContent.classList.remove('hidden');
            imprintContent.classList.add('hidden');
        }
    }

    document.getElementById('openImprint').addEventListener('click', (e) => {
        e.preventDefault();
        openModal('imprint');
    });

    document.getElementById('openPrivacy').addEventListener('click', (e) => {
        e.preventDefault();
        openModal('privacy');
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
            setTimeout(() => modal.classList.add('hidden'), 300); // Wait for transition
        });
    }

    // Close on outside click
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                setTimeout(() => modal.classList.add('hidden'), 300);
            }
        });
    }

});
