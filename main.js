function scoreAssessment() {

    const answers = {

        q1: document.querySelector(
            'input[name="q1"]:checked'
        ),

        q2: document.querySelector(
            'input[name="q2"]:checked'
        ),

        q3: document.querySelector(
            'input[name="q3"]:checked'
        ),

        q4: document.querySelector(
            'input[name="q4"]:checked'
        ),

        q5: document.querySelector(
            'input[name="q5"]:checked'
        ),

        q6: document.querySelector(
            'input[name="q6"]:checked'
        )

    };

    const unanswered =
        Object.values(answers)
        .filter(answer => answer === null);


    if (unanswered.length > 0) {

        alert(
            "Please answer all six questions before calculating your score."
        );

        return;

    }

    const securityQuestions = [
        answers.q1,
        answers.q2,
        answers.q3
    ];

    const securityCorrect =
        securityQuestions.filter(
            answer => answer.value === "yes"
        ).length;
    const securityScore =
        Math.round(
            (securityCorrect / 3) * 100
        );

    const privacyScore =
        answers.q4.value === "yes"
            ? 100
            : 0;
    const energyScore =
        answers.q5.value === "yes"
            ? 100
            : 0;

    const pstiScore =
        answers.q6.value === "yes"
            ? 100
            : 0;

    const overallScore =
        Math.round(
            (
                securityScore +
                privacyScore +
                energyScore +
                pstiScore
            ) / 4
        );
    let level;
    let advice;
    if (overallScore >= 80) {
        level = "Excellent";
        advice =
            "Great job! You demonstrate strong awareness of key IoT risks.";
    }
    else if (overallScore >= 60) {
        level = "Good";
        advice =
            "You are aware of many key IoT risks. Keep improving your security and privacy habits.";
    }
    else if (overallScore >= 40) {
        level = "Developing";
        advice =
            "You have some awareness of IoT risks, but there are areas where your knowledge could be improved.";

    }
    else {
        level = "Needs Improvement";
        advice =
            "Consider learning more about IoT security, privacy, energy efficiency and UK PSTI requirements.";

    }

    document.getElementById(
        "overallScore"
    ).textContent =
        overallScore + "%";
    document.getElementById(
        "scoreLevel"
    ).textContent =
        level;
    document.getElementById(
        "resultAdvice"
    ).textContent =
        advice;
    document.getElementById(
        "securityScore"
    ).textContent =
        securityScore + "%";
    document.getElementById(
        "privacyScore"
    ).textContent =
        privacyScore + "%";
    document.getElementById(
        "energyScore"
    ).textContent =
        energyScore + "%";
    document.getElementById(
        "pstiScore"
    ).textContent =
        pstiScore + "%";
    document.getElementById(
        "securityBar"
    ).style.width =
        securityScore + "%";
    document.getElementById(
        "privacyBar"
    ).style.width =
        privacyScore + "%";
    document.getElementById(
        "energyBar"
    ).style.width =
        energyScore + "%";
    document.getElementById(
        "pstiBar"
    ).style.width =
        pstiScore + "%";
    let recommendations = [];
    if (answers.q1.value === "no") {
        recommendations.push(
            "Change default passwords and use unique credentials."
        );
    }
    if (answers.q2.value === "no") {
        recommendations.push(
            "Check for and install available IoT security updates."
        );
    }
    if (answers.q3.value === "no") {
        recommendations.push(
            "Enable multi-factor authentication where available."
        );
    }
    if (answers.q4.value === "no") {
        recommendations.push(
            "Review privacy settings and understand what data your devices collect."
        );
    }
    if (answers.q5.value === "no") {
        recommendations.push(
            "Consider schedules or switching devices off when they are not needed."
        );
    }
    if (answers.q6.value === "no") {
        recommendations.push(
            "Learn more about UK PSTI requirements and manufacturer security information."
        );
    }

    if (recommendations.length === 0) {
        recommendations.push(
            "Continue reviewing device security and privacy settings regularly."
        );
        recommendations.push(
            "Continue keeping your IoT devices updated."
        );
    }

    const recommendationList =
        document.getElementById(
            "recommendations"
        );
    recommendationList.innerHTML =
        "";
    recommendations.forEach(
        recommendation => {
            const li =
                document.createElement("li");
            li.innerHTML = `
                <span>✓</span>
                ${recommendation}
            `;
            recommendationList.appendChild(
                li
            );
        }
    );

    document.querySelector(
        ".score-result-card"
    ).scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
function showInfo(topic)
{
const info = document.getElementById("iotInfo");
if(topic === "watch"){
   info.innerHTML = `
   <h2>Smart Watches</h2>
   <p>
   A smartwatch is a wearable IoT device that connects to smartphones and cloud services.
   It can track:
   <ul>
   <li>Heart rate</li>
   <li>Sleep quality</li>
   <li>Fitness activity</li>
   <li>Location information</li>
   </ul>
   Many smartwatches continuously collect health data
   and send it to mobile applications.
   </p>
   <img src="images/watch.jpg" alt="Smart Watch" />
`;
}
else if(topic === "home"){
info.innerHTML = `
<h2>Smart Homes</h2>
<p>
A smart home uses connected devices to automate
tasks inside a house.
Examples include:
<ul>
<li>Smart lighting</li>
<li>Smart thermostats</li>
<li>Smart doorbells</li>
<li>Security cameras</li>
</ul>
These devices can be controlled remotely using
mobile phones or voice assistants.
</p>
<img src="images/home.jpg" alt="Smart Home" />
`;
}
else if(topic === "car"){
info.innerHTML = `
<h2>Connected Cars</h2>
<p>
Connected vehicles communicate with the internet,
other vehicles and road infrastructure.
Benefits include:
<ul>
<li>Navigation updates</li>
<li>Traffic information</li>
<li>Vehicle diagnostics</li>
<li>Remote monitoring</li>
</ul>
These systems improve convenience and road safety.
</p>
<img src="images/car.jpg" alt="Connected Car" />
`;
}
else if(topic === "city"){
info.innerHTML = `
<h2>Smart Cities</h2>
<p>
Smart cities use IoT sensors to improve urban life.
Examples:
<ul>
<li>Traffic management</li>
<li>Smart parking</li>
<li>Air quality monitoring</li>
<li>Energy management</li>
</ul>
Sensors help cities become safer, cleaner and
more efficient.
</p>
<img src="images/city.jpg" alt="Smart City" />
`;
}
}
function calculateEnergy() {
    const power =
        parseFloat(
            document.getElementById("powerInput").value
        ) || 0;
    const hours =
        parseFloat(
            document.getElementById("hoursInput").value
        ) || 0;
    const days =
        parseFloat(
            document.getElementById("daysInput").value
        ) || 0;

    const monthlyEnergy =
        (power * hours * days) / 1000;
    const result =
        monthlyEnergy.toFixed(2);
    document.getElementById(
        "energyResult"
    ).textContent = result;
    document.getElementById(
        "energyResultText"
    ).textContent =
        `Based on the current settings, this device
        would use approximately ${result} kWh per month.`;

    const meterValue =
        Math.min(
            (monthlyEnergy / 30) * 100,
            100
        );
    document.getElementById(
        "energyMeter"
    ).style.width =
        meterValue + "%";
}

document.addEventListener(
    "DOMContentLoaded",
    function () {
        const hoursInput =
            document.getElementById(
                "hoursInput"
            );
        const daysInput =
            document.getElementById(
                "daysInput"
            );
        if (hoursInput) {
            hoursInput.addEventListener(
                "input",
                function () {
                    document.getElementById(
                        "hoursValue"
                    ).textContent =
                        this.value;
                    calculateEnergy();
                }
            );
        }
        if (daysInput) {
            daysInput.addEventListener(
                "input",
                function () {
                    document.getElementById(
                        "daysValue"
                    ).textContent =
                        this.value;
                    calculateEnergy();
                }
            );
        }

        if (
            document.getElementById(
                "energyResult"
            )
        ) {
            calculateEnergy();
        }

        if (
            document.querySelector(
                ".energy-check"
            )
        ) {
            updateEnergyScore();
        }
    }
);

function updateEnergyScore() {
    const checks =
        document.querySelectorAll(
            ".energy-check"
        );
    if (!checks.length) {
        return;
    }
    let completed = 0;
    checks.forEach(
        check => {
            if (check.checked) {
                completed++;
            }
        }
    );
    const percentage =
        Math.round(
            (completed / checks.length) * 100
        );
    document.getElementById(
        "habitScore"
    ).textContent =
        percentage + "%";
    document.getElementById(
        "habitBar"
    ).style.width =
        percentage + "%";
    const message =
        document.getElementById(
            "habitMessage"
        );

    if (percentage === 0) {
        message.textContent =
            "Start checking the practices you already follow.";
    }

    else if (percentage < 40) {
        message.textContent =
            "There are several opportunities to improve your energy habits.";
    }
    else if (percentage < 70) {
        message.textContent =
            "Good start. Consider adopting more energy-aware practices.";
    }
    else if (percentage < 100) {
        message.textContent =
            "Great progress. Keep improving your smart-home habits.";
    }
    else {

        message.textContent =
            "Excellent! You are demonstrating strong energy-awareness habits.";
    }

    const finalScore =
        document.getElementById(
            "finalEnergyScore"
        );
    if (finalScore) {
        finalScore.textContent =
            percentage + "%";
    }
}

function selectSchedule(
    schedule,
    button
) {

    document
        .querySelectorAll(
            ".schedule-tab"
        )
        .forEach(
            tab => {
                tab.classList.remove(
                    "active"
                );
            }
        );

    button.classList.add(
        "active"
    );
    const icon =
        document.getElementById(
            "scheduleIcon"
        );
    const title =
        document.getElementById(
            "scheduleTitle"
        );
    const description =
        document.getElementById(
            "scheduleDescription"
        );
    if (schedule === "home") {
        icon.textContent = "🏠";
        title.textContent =
            "Home Mode";
        description.textContent =
            "Devices can operate according to normal household routines.";
    }
    else if (schedule === "night") {
        icon.textContent = "🌙";
        title.textContent =
            "Night Mode";
        description.textContent =
            "Reduce unnecessary device operation while household activity is low.";
    }
    else if (schedule === "away") {
        icon.textContent = "🏖️";
        title.textContent =
            "Away Mode";
        description.textContent =
            "Non-essential devices can be scheduled to reduce unnecessary operation.";
    }
    else if (schedule === "work") {
        icon.textContent = "💼";
        title.textContent =
            "Workday Mode";
        description.textContent =
            "Configure devices around typical working and household schedules.";
    }
}
function answerQuiz(
    button,
    correct
) {
    const feedback =
        document.getElementById(
            "quizFeedback"
        );
    document
        .querySelectorAll(
            ".quiz-options button"
        )
        .forEach(
            option => {
                option.disabled = true;
            }
        );
    if (correct) {
        feedback.className =
            "quiz-feedback correct";
        feedback.innerHTML =
            `
            <strong>✓ Correct!</strong><br>
            Using appropriate schedules and
            energy-saving settings can help reduce
            unnecessary device operation while
            allowing IoT devices to remain useful.
            `;
    }
    else {
        feedback.className =
            "quiz-feedback incorrect";
        feedback.innerHTML =
            `
            <strong>✕ Not quite.</strong><br>
            Consider using appropriate schedules and
            energy-saving settings instead of disabling
            important security or device functions.
            `;
    }
}
/* =========================================================
   IOT SECURITY PAGE
========================================================= */


/* =========================================================
   DEVICE SECURITY INFORMATION
========================================================= */

function showSecurityDevice(
    device,
    button
) {

    document
        .querySelectorAll(
            ".security-device-tab"
        )
        .forEach(
            tab => {

                tab.classList.remove(
                    "active"
                );

            }
        );


    button.classList.add(
        "active"
    );


    const icon =
        document.getElementById(
            "securityDeviceIcon"
        );

    const title =
        document.getElementById(
            "securityDeviceTitle"
        );

    const description =
        document.getElementById(
            "securityDeviceDescription"
        );

    const security =
        document.getElementById(
            "securityDeviceSecurity"
        );

    const privacy =
        document.getElementById(
            "securityDevicePrivacy"
        );

    const energy =
        document.getElementById(
            "securityDeviceEnergy"
        );


    if (device === "camera") {

        icon.textContent = "📹";

        title.textContent =
            "Smart Security Cameras";

        description.textContent =
            "Cameras can collect sensitive visual information. Users should review account security, software updates, access permissions and privacy settings.";

        security.textContent =
            "Use strong authentication and keep the camera software updated.";

        privacy.textContent =
            "Review recording, storage and who can access camera footage.";

        energy.textContent =
            "Consider recording schedules and unnecessary continuous operation.";

    }


    else if (device === "speaker") {

        icon.textContent = "🔊";

        title.textContent =
            "Smart Speakers";

        description.textContent =
            "Smart speakers may process voice interactions and connect to online services. Users should understand account, privacy and access settings.";

        security.textContent =
            "Secure the account connected to the speaker and keep software updated.";

        privacy.textContent =
            "Review voice history, microphone permissions and connected services.";

        energy.textContent =
            "Consider standby behaviour and whether all features need to remain active.";

    }


    else if (device === "thermostat") {

        icon.textContent = "🌡️";

        title.textContent =
            "Smart Thermostats";

        description.textContent =
            "Smart thermostats connect home automation with heating and cooling systems, making secure configuration important.";

        security.textContent =
            "Protect the associated account and apply available security updates.";

        privacy.textContent =
            "Review information collected about schedules and household activity.";

        energy.textContent =
            "Use appropriate heating schedules to reduce unnecessary energy use.";

    }


    else if (device === "lock") {

        icon.textContent = "🔐";

        title.textContent =
            "Smart Locks";

        description.textContent =
            "Smart locks can control physical access to a property, making account security and device configuration particularly important.";

        security.textContent =
            "Use strong authentication and keep the device and associated account secure.";

        privacy.textContent =
            "Review access logs and who has permission to control the lock.";

        energy.textContent =
            "Monitor battery status and configure alerts appropriately.";

    }

}


/* =========================================================
   SECURITY AWARENESS SCORE
========================================================= */
function calculateSecurityAwareness() {
    const questions = [
        "securityQ1",
        "securityQ2",
        "securityQ3",
        "securityQ4"
    ];
    let answered = 0;
    let yesAnswers = 0;
    questions.forEach(
        question => {
            const selected =
                document.querySelector(
                    `input[name="${question}"]:checked`
                );
            if (selected) {
                answered++;
                if (
                    selected.value === "yes"
                ) {
                    yesAnswers++;
                }
            }
        }
    );
    const scoreElement =
        document.getElementById(
            "securityAwarenessScore"
        );
    const messageElement =
        document.getElementById(
            "securityAwarenessMessage"
        );
    if (answered < questions.length) {
        scoreElement.textContent = "--";
        messageElement.textContent =
            "Please answer all four questions before calculating your score.";

        return;
    }
    const score =
        Math.round(
            (yesAnswers /
                questions.length) *
            100
        );
    scoreElement.textContent =
        score + "%";
    if (score === 100) {
        messageElement.textContent =
            "Excellent awareness. Continue reviewing your devices and security settings.";
    }
    else if (score >= 75) {
        messageElement.textContent =
            "Good awareness. Consider reviewing any remaining security gaps.";
    }
    else if (score >= 50) {
        messageElement.textContent =
            "You have a reasonable starting point, but there are several areas you could improve.";
    }
    else {
        messageElement.textContent =
            "Your answers suggest several opportunities to improve your IoT security awareness.";
    }
}

function updateSecurityChecklist() {
    const checks =
        document.querySelectorAll(
            ".security-check"
        );
    if (!checks.length) {
        return;
    }
    let completed = 0;
    checks.forEach(
        check => {
            if (check.checked) {

                completed++;
            }
        }
    );
    const score =
        Math.round(
            (completed /
                checks.length) *
            100
        );
    const scoreElement =
        document.getElementById(
            "securityChecklistScore"
        );
    const bar =
        document.getElementById(
            "securityChecklistBar"
        );
    const message =
        document.getElementById(
            "securityChecklistMessage"
        );
    scoreElement.textContent =
        score + "%";
    bar.style.width =
        score + "%";
    if (score === 0) {
        message.textContent =
            "Start checking the security practices you already follow.";
    }
    else if (score < 50) {
        message.textContent =
            "There are several security practices you could consider adopting.";
    }
    else if (score < 100) {
        message.textContent =
            "Good progress. Review the remaining security practices.";
    }
    else {
        message.textContent =
            "Excellent! You have selected all of the listed security practices.";
    }
}

document.addEventListener(
    "DOMContentLoaded",
    function () {
        document
            .querySelectorAll(
                ".security-check"
            )
            .forEach(
                checkbox => {
                    checkbox.addEventListener(
                        "change",
                        updateSecurityChecklist
                    );
                }
            );
    }
);

/* =========================================================
   CYBER ATTACKS PAGE
========================================================= */
function showAttack(
    attack,
    button
) {
    document
        .querySelectorAll(
            ".attack-card"
        )
        .forEach(
            card => {

                card.classList.remove(
                    "active"
                );
            }
        );
    button.classList.add(
        "active"
    );
    const icon =
        document.getElementById(
            "attackDetailIcon"
        );
    const title =
        document.getElementById(
            "attackDetailTitle"
        );

    const description =
        document.getElementById(
            "attackDetailDescription"
        );
    const impact =
        document.getElementById(
            "attackImpact"
        );
    const protection =
        document.getElementById(
            "attackProtection"
        );
    if (attack === "password") {
        icon.textContent = "🔑";
        title.textContent =
            "Password Attacks";
        description.textContent =
            "Weak, reused or unchanged credentials can increase the likelihood of unauthorised access to an IoT account or device.";
        impact.textContent =
            "An attacker may gain access to an account or device and potentially access information or functionality.";
        protection.textContent =
            "Use strong unique credentials, change default passwords where appropriate and enable MFA when available.";
    }
    else if (attack === "malware") {
        icon.textContent = "🦠";
        title.textContent =
            "Malware";
        description.textContent =
            "Malware is malicious software that can affect devices and systems. Vulnerable or poorly maintained IoT devices may be exposed to malicious software.";
        impact.textContent =
            "Malicious software may interfere with device operation, expose information or allow unauthorised activity.";
        protection.textContent =
            "Keep devices updated, use trusted services and monitor unusual device behaviour.";
    }
    else if (attack === "botnet") {
        icon.textContent = "🤖";
        title.textContent =
            "IoT Botnets";
        description.textContent =
            "A botnet is a collection of compromised devices that can be controlled as part of a larger malicious network.";
        impact.textContent =
            "A compromised IoT device may be used as part of wider malicious activity without the owner's knowledge.";
        protection.textContent =
            "Change default credentials, keep devices updated and replace unsupported devices where appropriate.";
    }
    else if (attack === "dos") {
        icon.textContent = "🌐";
        title.textContent =
            "Denial of Service";
        description.textContent =
            "Denial-of-service attacks attempt to make a service or device unavailable to legitimate users.";
        impact.textContent =
            "Users may experience service disruption or loss of access to connected functionality.";

        protection.textContent =
            "Use secure device configurations, maintain updates and follow appropriate network security practices.";
    }
    else if (attack === "phishing") {
        icon.textContent = "🎣";
        title.textContent =
            "Phishing";
        description.textContent =
            "Phishing uses deceptive messages or websites to persuade users to provide information or take an unsafe action.";
        impact.textContent =
            "A successful phishing attempt can lead to compromised accounts or disclosure of sensitive information.";
        protection.textContent =
            "Do not follow suspicious links. Verify requests through trusted channels and use MFA where available.";
    }
    else if (attack === "privacy") {
        icon.textContent = "👁️";
        title.textContent =
            "Privacy Attacks";
        description.textContent =
            "Poorly secured IoT devices can expose information about users, homes, routines or device activity.";
        impact.textContent =
            "Personal information or behavioural data could be accessed or exposed without appropriate authorisation.";
        protection.textContent =
            "Review privacy settings, permissions, data collection and connected services.";
    }
}
function answerAttackQuiz(
    button,
    correct
) {
    const feedback =
        document.getElementById(
            "attackQuizFeedback"
        );
    document
        .querySelectorAll(
            ".attack-quiz-options button"
        )
        .forEach(
            option => {
                option.disabled = true;
            }
        );

    if (correct) {
        feedback.className =
            "attack-quiz-feedback correct";
        feedback.innerHTML =
            `
            <strong>✓ Correct!</strong><br>
            Suspicious messages should not be trusted
            automatically. Avoid the link and verify
            the request using a trusted method.
            `;
    }
    else {
        feedback.className =
            "attack-quiz-feedback incorrect";
        feedback.innerHTML =
            `
            <strong>✕ Not quite.</strong><br>
            Avoid suspicious links and verify requests
            through a trusted channel instead.
            `;
    }
}
/* =========================================================
   STREET SURVEILLANCE
========================================================= */
function ssScrollTo(sectionId) {
    const section =
        document.getElementById(sectionId);
    if (!section) {
        return;
    }
    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
function calculateStreetSurveillanceScore() {
    let score = 0;
    let answered = 0;
    const totalQuestions = 5;
    for (let i = 1; i <= totalQuestions; i++) {
        const answer =
            document.querySelector(
                `input[name="ssQ${i}"]:checked`
            );

        if (answer) {
            answered++;
            score += Number(answer.value);
        }
    }
    if (answered !== totalQuestions) {
        alert(
            "Please answer all five questions before calculating your score."
        );
        return;
    }

    const percentage =
        Math.round(
            (score / totalQuestions) * 100
        );
    const circle =
        document.getElementById(
            "ssScoreCircle"
        );
    const scoreText =
        document.getElementById(
            "ssScore"
        );
    const result =
        document.getElementById(
            "ssResult"
        );
    const feedback =
        document.getElementById(
            "ssFeedback"
        );
    circle.style.setProperty(
        "--score",
        percentage + "%"
    );
    scoreText.textContent =
        percentage + "%";
    if (percentage === 100) {
        result.textContent =
            "Excellent Awareness!";
        feedback.textContent =
            "You have demonstrated a strong understanding of street surveillance, cybersecurity, privacy and responsible use.";
    }
    else if (percentage >= 80) {
        result.textContent =
            "Very Good Awareness";
        feedback.textContent =
            "You have a strong understanding of the key issues surrounding connected street surveillance.";
    }
    else if (percentage >= 60) {
        result.textContent =
            "Good Awareness";
        feedback.textContent =
            "You understand many of the key concepts. Consider reviewing the security and privacy sections to strengthen your knowledge.";
    }
    else if (percentage >= 40) {
        result.textContent =
            "Developing Awareness";
        feedback.textContent =
            "You have some understanding of the topic. Explore the information above and try the assessment again.";
    }
    else {
        result.textContent =
            "More Learning Recommended";
        feedback.textContent =
            "Review the sections on cybersecurity, privacy, data management and responsible surveillance.";
    }
    document
        .getElementById("ssScoreCircle")
        .scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
}
function resetStreetSurveillanceQuiz() {

    const answers =
        document.querySelectorAll(
            'input[name^="ssQ"]'
        );
    answers.forEach(function(answer) {
        answer.checked = false;
    });
    const circle =
        document.getElementById(
            "ssScoreCircle"
        );
    circle.style.setProperty(
        "--score",
        "0%"
    );
    document.getElementById(
        "ssScore"
    ).textContent = "0%";
    document.getElementById(
        "ssResult"
    ).textContent =
        "Complete the quiz"
    document.getElementById(
        "ssFeedback"
    ).textContent =
        "Answer all five questions to calculate your score.";
}

/* =========================================================
   PRIVACY PAGE
========================================================= */
function pvScrollTo(sectionId) {
    const section =
        document.getElementById(sectionId);
    if (!section) {
        return;
    }
    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
function calculatePrivacyScore() {
    let score = 0;
    let answered = 0;
    const totalQuestions = 5;
    for (
        let i = 1;
        i <= totalQuestions;
        i++
    ) {
        const answer =
            document.querySelector(
                `input[name="pvQ${i}"]:checked`
            );
        if (answer) {
            answered++;
            score += Number(answer.value);
        }
    }
    if (answered !== totalQuestions) {
        alert(
            "Please answer all five questions before calculating your score."
        );
        return;
    }
    const percentage =
        Math.round(
            (score / totalQuestions) * 100
        );
    const circle =
        document.getElementById(
            "pvScoreCircle"
        );
    const scoreText =
        document.getElementById(
            "pvScore"
        );
    const result =
        document.getElementById(
            "pvResult"
        );
    const feedback =
        document.getElementById(
            "pvFeedback"
        );
    circle.style.setProperty(
        "--pv-score",
        percentage + "%"
    );
    scoreText.textContent =
        percentage + "%";
    if (percentage === 100) {
        result.textContent =
            "Excellent Privacy Awareness!";
        feedback.textContent =
            "You have demonstrated a strong understanding of IoT privacy and responsible data practices.";
    }
    else if (percentage >= 80) {
        result.textContent =
            "Very Good Awareness";
        feedback.textContent =
            "You understand the main privacy considerations associated with connected devices.";
    }
    else if (percentage >= 60) {
        result.textContent =
            "Good Awareness";
        feedback.textContent =
            "You have a good foundation. Review the privacy checklist to strengthen your understanding.";
    }
    else if (percentage >= 40) {
        result.textContent =
            "Developing Awareness";
        feedback.textContent =
            "You understand some privacy concepts, but there are areas that you could explore further.";
    }
    else {
        result.textContent =
            "More Learning Recommended";
        feedback.textContent =
            "Review the sections above to learn more about IoT data collection, privacy risks and practical protection.";
    }
    document
        .getElementById("pvScoreCircle")
        .scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
}
function resetPrivacyQuiz() {
    const answers =
        document.querySelectorAll(
            'input[name^="pvQ"]'
        );
    answers.forEach(function(answer) {
        answer.checked = false;
    });
    const circle =
        document.getElementById(
            "pvScoreCircle"
        );
    circle.style.setProperty(
        "--pv-score",
        "0%"
    );
    document.getElementById(
        "pvScore"
    ).textContent = "0%";
    document.getElementById(
        "pvResult"
    ).textContent =
        "Complete the quiz";
    document.getElementById(
        "pvFeedback"
    ).textContent =
        "Answer all five questions to calculate your privacy awareness score.";
}

/* =========================================================
   UK PSTI QUIZ
========================================================= */

function answerPstiQuiz(button, correct) {
    const feedback =
        document.getElementById(
            "pstiQuizFeedback"
        );
    const options =
        document.querySelectorAll(
            ".psti-quiz-options button"
        );
    options.forEach(
        option => {
            option.disabled = true;

        }
    );
    if (correct) {
        button.style.borderColor =
            "#25d69c";
        button.style.background =
            "#102b2b";
        feedback.className =
            "psti-quiz-feedback correct";
        feedback.innerHTML = `
            <strong>✓ Correct!</strong><br>
            The UK PSTI requirements prohibit universal
            default passwords and require passwords to meet
            specified security requirements.
        `;

    }

    else {
        button.style.borderColor =
            "#ff5c68";
        button.style.background =
            "#351b20";
        feedback.className =
            "psti-quiz-feedback incorrect";

        feedback.innerHTML = `
            <strong>✕ Not quite.</strong><br>
            One of the key UK PSTI requirements concerns
            passwords. Products must not rely on universal
            default passwords that are easily guessable.
        `;
    }
}