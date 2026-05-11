/* script.js */

const API_URL = "http://127.0.0.1:8000";


/* ===================================== */
/* GET AI RECOMMENDATION */
/* ===================================== */

async function getRecommendation() {

    const query =
        document.getElementById("query").value;

    const budget =
        document.getElementById("budget").value;



    if (!query || !budget) {

        alert("Please enter query and budget");

        return;
    }



    const loading =
        document.getElementById("loading");

    const resultDiv =
        document.getElementById("recommendationResult");



    loading.style.display = "block";

    resultDiv.innerHTML = "";



    try {

        const response = await fetch(

            `${API_URL}/ai-recommendation`,

            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    query: query,

                    budget: budget
                })
            }
        );



        const data = await response.json();



        loading.style.display = "none";



        resultDiv.innerHTML = `

            <div class="recommendation-card">

                <h2 class="ai-title">

                    🤖 AI Recommendation

                </h2>

                <div class="ai-content">

                    ${formatRecommendation(
                        data.recommendation
                    )}

                </div>

            </div>

        `;
    }

    catch (error) {

        console.log(error);

        loading.style.display = "none";



        resultDiv.innerHTML = `

            <div class="recommendation-card">

                <h2>❌ Error</h2>

                <p>
                    Failed to get AI recommendation.
                </p>

            </div>

        `;
    }
}





/* ===================================== */
/* FORMAT AI RESPONSE */
/* ===================================== */

function formatRecommendation(text) {

    let formatted = text;



    /* REMOVE MARKDOWN */

    formatted = formatted.replace(/#/g, "");

    formatted = formatted.replace(/\*\*/g, "");

    formatted = formatted.replace(/`/g, "");



    /* REMOVE TRIP TITLE TEXT */

    formatted = formatted.replace(
        /Trip Title/gi,
        ""
    );



    /* REMOVE NUMBERED SECTION LINES */

    formatted = formatted.replace(
        /^\s*\d+\.\s*(Trip Title|Day Wise Itinerary|Budget Breakdown|Best Tourist Places|Recommended Hotels|Food Suggestions|Travel Tips)?\s*$/gim,
        ""
    );



    /* REMOVE EMPTY BULLETS */

    formatted = formatted.replace(
        /^\s*[•+\-*]\s*$/gm,
        ""
    );



    /* SPLIT INTO LINES */

    let lines = formatted.split("\n");



    /* REMOVE EMPTY LINES */

    lines = lines.filter(line => {

        return line.trim() !== "";
    });



    /* MAIN TITLE */

    for (let i = 0; i < lines.length; i++) {

        if (lines[i].trim().length > 10) {

            lines[i] = `

                <div class="main-trip-title">

                    ${lines[i].trim()}

                </div>

            `;

            break;
        }
    }



    formatted = lines.join("\n");



    /* ===================================== */
    /* MAIN SECTION HEADINGS */
    /* ===================================== */

    formatted = formatted.replace(

        /Day Wise Itinerary/gi,

        '<h2>📅 Day Wise Itinerary</h2>'
    );



    formatted = formatted.replace(

        /Budget Breakdown/gi,

        '<h2>💰 Budget Breakdown</h2>'
    );



    formatted = formatted.replace(

        /Best Tourist Places/gi,

        '<h2>🖼️ Best Tourist Places</h2>'
    );



    formatted = formatted.replace(

        /Budget Hotels/gi,

        '<h3>💸 Budget Hotels</h3>'
    );



    formatted = formatted.replace(

        /Premium Hotels/gi,

        '<h3>🌟 Premium Hotels</h3>'
    );



    formatted = formatted.replace(

        /Travel Tips/gi,

        '<h2>⚠️ Travel Tips</h2>'
    );



    /* REMOVE FOOD HEADINGS */

    formatted = formatted.replace(

        /Food Suggestions/gi,

        ''
    );



    formatted = formatted.replace(

        /Street Food/gi,

        ''
    );



    formatted = formatted.replace(

        /Local Cuisine/gi,

        ''
    );



    /* ===================================== */
    /* DAY HEADINGS */
    /* ===================================== */

    formatted = formatted.replace(

        /Day\s\d+:[^\n]*/gi,

        function(match) {

            return `

                <h3>

                    ${match.trim()}

                </h3>

            `;
        }
    );



    /* ===================================== */
    /* BULLET POINTS */
    /* ===================================== */

    formatted = formatted.replace(

        /^\s*[-*+]\s+/gm,

        "• "
    );



    /* REMOVE RANDOM : */

    formatted = formatted.replace(

        /^\s*:\s*$/gm,

        ""
    );



    /* CLEAN EXTRA SPACES */

    formatted = formatted.replace(

        /\n{2,}/g,

        "\n"
    );



    /* CONVERT TO HTML BREAKS */

    formatted = formatted.replace(

        /\n/g,

        "<br>"
    );



    return formatted;
}





/* ===================================== */
/* VOICE INPUT */
/* ===================================== */

function startVoiceInput() {

    const recognition =
        new webkitSpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();



    recognition.onresult = function(event) {

        document.getElementById("query").value =

            event.results[0][0].transcript;
    };
}