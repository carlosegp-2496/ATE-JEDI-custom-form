/* =========================================
   1. ATE JEDI READINESS ASSESSMENT
========================================= */
(function () {
  const root = document.getElementById("ate-jedi-assessment");
  if (!root || root.dataset.initialized === "true") return;
  root.dataset.initialized = "true";

  const journeyOptions = [
    "Preparing for initial B Corp Certification",
    "Preparing for B Corp recertification",
    "Already certified and working to strengthen our JEDI practices",
    "Exploring B Corp Certification for the first time",
    "Not currently pursuing certification, but interested in improving our JEDI practices",
  ];

  const questions = [
    {
      title: "Workforce Data & Employee Feedback",
      question:
        "Has your organization gathered employee feedback or voluntary workforce demographic data to understand equity and inclusion experiences?",
      service: "Workforce Equity & Organizational Culture Assessment",
    },
    {
      title: "Identifying JEDI Priorities",
      question:
        "Has your organization identified specific JEDI priorities based on employee feedback, organizational data or an equity assessment?",
      service: "JEDI Readiness Assessment & Gap Analysis",
    },
    {
      title: "Policies & Organizational Practices",
      question:
        "Have you reviewed your workplace policies and practices to identify potential barriers to equity and inclusion?",
      service: "JEDI Policy & Practices Review",
    },
    {
      title: "Leadership Education & Accountability",
      question:
        "Have your organizational leaders received education to strengthen their understanding of JEDI and their accountability for implementation?",
      service: "JEDI Leadership Education & Capacity Building",
    },
    {
      title: "Implementation of JEDI Actions",
      question:
        "Has your organization implemented and documented meaningful JEDI actions within your workplace or broader business operations?",
      service: "JEDI Strategy & Implementation Roadmap",
    },
    {
      title: "Measurement & Continuous Improvement",
      question:
        "Does your organization have a process to measure progress, maintain supporting evidence and regularly review its JEDI commitments?",
      service: "JEDI Measurement & Progress Reporting",
    },
  ];

  const points = {
    Yes: 2,
    Partially: 1,
    No: 0,
    Unsure: 0,
  };

  const messages = {
    high: {
      title: "Building on Your JEDI Foundation",
      message:
        "Your responses suggest that your organization has established several foundational JEDI practices. The next step is to confirm how these practices align with applicable B Lab requirements, identify any remaining gaps, and ensure your progress is supported by appropriate documentation. All Things Equitable can help you validate your current approach and identify opportunities for continued improvement.",
    },
    medium: {
      title: "Opportunities to Strengthen Your JEDI Practices",
      message:
        "Your organization appears to have some important JEDI practices underway, with opportunities to strengthen consistency, accountability and implementation. All Things Equitable can help you assess your current state, prioritize improvements and develop a practical roadmap aligned with your organizational needs and applicable B Lab requirements.",
    },
    low: {
      title: "Establishing Your JEDI Foundation",
      message:
        "Your responses suggest that your organization may benefit from establishing or strengthening foundational JEDI practices. All Things Equitable can help you understand your current state, identify priorities and develop an achievable implementation plan that supports meaningful and sustainable progress.",
    },
  };

  let currentStep = -1;
  let journey = "";
  let answers = {};
  let contactInfo = {};

  const welcome = root.querySelector("#ate-welcome");
  const contactScreen = root.querySelector("#ate-contact");
  const questionsScreen = root.querySelector("#ate-questions");
  const resultsScreen = root.querySelector("#ate-results");
  const content = root.querySelector("#ate-question-content");

  function showScreen(screen) {
    welcome.classList.add("ate-hidden");
    contactScreen.classList.add("ate-hidden");
    questionsScreen.classList.add("ate-hidden");
    resultsScreen.classList.add("ate-hidden");
    screen.classList.remove("ate-hidden");
  }

  function renderStep() {
    const totalSteps = questions.length + 1;

    root.querySelector("#ate-step-label").textContent =
      currentStep === 0
        ? "Your B Corp journey"
        : "Question " + currentStep + " of 6";

    const progress =
      currentStep === 0 ? 0 : ((currentStep - 1) / questions.length) * 100;

    root.querySelector("#ate-progress-fill").style.width = progress + "%";

    root.querySelector('[data-action="back"]').style.visibility =
      currentStep === 0 ? "hidden" : "visible";

    root.querySelector('[data-action="next"]').textContent =
      currentStep === totalSteps - 1 ? "Submit My Assessment" : "Continue";

    if (currentStep === 0) {
      content.innerHTML = `
        <h3>Where Are You in Your B Corp Journey?</h3>
        <p class="ate-muted">
          This question helps us understand your organization's
          current stage. It does not affect your readiness results.
        </p>
        ${journeyOptions
          .map(
            (option, index) => `
          <label class="ate-option">
            <input type="radio" name="ate-journey"
              value="${index}" ${journey === option ? "checked" : ""}>
            <span>${option}</span>
          </label>
        `,
          )
          .join("")}
      `;
    } else {
      const q = questions[currentStep - 1];
      const selected = answers[currentStep - 1] || "";

      content.innerHTML = `
        <h3>${q.title}</h3>
        <p>${q.question}</p>
        ${["Yes", "Partially", "No", "Unsure"]
          .map(
            (option) => `
          <label class="ate-option">
            <input type="radio" name="ate-answer"
              value="${option}" ${selected === option ? "checked" : ""}>
            <span>${option}</span>
          </label>
        `,
          )
          .join("")}
      `;
    }
  }

  function showResults() {
    const score = Object.values(answers).reduce(
      (total, answer) => total + points[answer],
      0,
    );

    let category;
    if (score >= 10) category = messages.high;
    else if (score >= 6) category = messages.medium;
    else category = messages.low;

    root.querySelector("#ate-result-title").textContent = category.title;

    root.querySelector("#ate-score").textContent = score + " / 12";

    root.querySelector("#ate-result-message").textContent = category.message;

    const recommendations = questions
      .map((q, index) => ({
        question: q.title,
        service: q.service,
        answer: answers[index],
      }))
      .filter((item) => item.answer !== "Yes");

    const recommendationContainer = root.querySelector("#ate-recommendations");

    let recommendationsText = "";
    if (recommendations.length === 0) {
      recommendationsText =
        "No immediate areas identified; validate current practices and supporting documentation.";
      recommendationContainer.innerHTML =
        "<p>Your responses did not identify any immediate areas for additional support. You may still wish to validate your practices and supporting documentation.</p>";
    } else {
      recommendationsText = recommendations
        .map(
          (item) =>
            `${item.question} — Response: ${item.answer}. Potential ATE support: ${item.service}`,
        )
        .join("\n");
      recommendationContainer.innerHTML = recommendations
        .map(
          (item) => `
        <div class="ate-recommendation">
          <strong>${item.question}</strong>
          <p class="ate-muted">Your response: ${item.answer}</p>
          <strong>Potential ATE support:</strong>
          <p>${item.service}</p>
        </div>
      `,
        )
        .join("");
    }

    root.dataset.assessmentScore = score;
    root.dataset.bcorpJourney = journey;
    root.dataset.assessmentAnswers = JSON.stringify(answers);
    root.dataset.assessmentCategory = category.title;
    root.dataset.assessmentRecommendations = recommendationsText;

    showScreen(resultsScreen);
  }

  // Dubsado native field mapping. Values are set through the native input setter
  // and input/change events so the form framework can detect the updates.
  const dubsadoSelectors = {
    firstName: "#element__6b15ca10a48e7c011bdb89f1 > input",
    lastName: "#element__6b15ca4fa48e7c011bdb89f2 > input",
    organization: "#element__6b15caa9a48e7c011bdb89f3 > input",
    email: "#element__5ccc70b7463c33357c93bd9a > input",
    jobTitle: "#element__6b15cac2a48e7c011bdb89f4 > input",
    website: "#element__6b15caffa48e7c011bdb89f5 > input",
    employeeCount: "#element__6b15cb25a48e7c011bdb89f6 > input",
    primaryInterest: "#element__6b15cb3fa48e7c011bdb89f7 > input",
    journey: "#element__6b15cb52a48e7c011bdb89f8 > input",
    answer1: "#element__6b15d048d68670523d1b4f4f > input",
    answer2: "#element__6b15d066d68670523d1b4f50 > input",
    answer3: "#element__6b15d080d68670523d1b4f51 > input",
    answer4: "#element__6b15d097d68670523d1b4f52 > input",
    answer5: "#element__6b15d0afd68670523d1b4f53 > input",
    answer6: "#element__6b15d0d7d68670523d1b4f57 > input",
    score: "#element__6b15d0e6d68670523d1b4f58 > input",
    category: "#element__6b15d10dd68670523d1b4f59 > input",
    recommendations: "#element__6b15d11ed68670523d1b4f5a > input",
  };

  function setNativeInput(selector, value, required = true) {
    const input = document.querySelector(selector);
    if (!input) {
      if (required) console.error("ATE: Dubsado field not found:", selector);
      return !required;
    }
    const prototype = Object.getPrototypeOf(input);
    const descriptor = Object.getOwnPropertyDescriptor(prototype, "value");
    if (descriptor && descriptor.set)
      descriptor.set.call(input, String(value ?? ""));
    else input.value = String(value ?? "");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }

  function collectContactInfo() {
    const get = (id) => root.querySelector("#" + id).value.trim();
    contactInfo = {
      firstName: get("ate-first-name"),
      lastName: get("ate-last-name"),
      organization: get("ate-org-name"),
      email: get("ate-email"),
      jobTitle: get("ate-job-title"),
      website: get("ate-website"),
      employeeCount: get("ate-employee-count"),
      primaryInterest: get("ate-primary-interest"),
    };
    return contactInfo;
  }

  // Keep Dubsado's mapped fields in the form for submission, but remove
  // their visible duplicates from the visitor-facing page.
  function hideNativeDubsadoFields() {
    const styleId = "ate-hide-native-dubsado-fields";
    let style = document.getElementById(styleId);
    if (!style) {
      style = document.createElement("style");
      style.id = styleId;
      document.head.appendChild(style);
    }
    const hiddenFieldRules = Object.values(dubsadoSelectors)
      .map(
        (selector) =>
          `${selector.split(" > ")[0]} { display: none !important; }`,
      )
      .join("\n");
    style.textContent = `${hiddenFieldRules}\n#submitButton { display: none !important; }`;
  }

  // Dubsado replaces its form with .form-viewer__completed-form after a
  // successful submission. Keep a detached copy of the results ready, then
  // place it inside that completion area when Dubsado swaps the DOM.
  let pendingResultsRoot = null;
  const completionObserver = new MutationObserver(() => {
    const completedForm = document.querySelector(
      ".form-viewer__completed-form",
    );
    if (
      !completedForm ||
      !pendingResultsRoot ||
      !completedForm.querySelector("#completionMessage")
    )
      return;

    completedForm.replaceChildren(pendingResultsRoot);
    completionObserver.disconnect();
    pendingResultsRoot = null;
  });
  completionObserver.observe(document.body, { childList: true, subtree: true });

  function createResultsSnapshot() {
    const snapshot = root.cloneNode(true);
    const sections = snapshot.querySelectorAll(".ate-card > section");
    sections.forEach((section) => {
      if (section.id !== "ate-results") section.remove();
    });

    const results = snapshot.querySelector("#ate-results");
    results.classList.remove("ate-hidden");
    const confirmation = results.querySelector("#ate-submission-confirmation");
    confirmation.classList.remove("ate-hidden");
    confirmation.textContent =
      "Thank you for completing the assessment. Your preliminary results are below.";

    // The original form's delegated listener is removed with Dubsado's form.
    // Reloading gives Retake Assessment a clean form for a new submission.
    snapshot.addEventListener("click", (event) => {
      const retakeButton = event.target.closest('[data-action="restart"]');
      if (retakeButton) window.location.reload();
    });

    return snapshot;
  }

  // Hide the native fields immediately. The input elements remain in the DOM
  // and retain their mapped values for Dubsado's submission process.
  hideNativeDubsadoFields();

  function mapAssessmentToDubsado(score, category, recommendationsText) {
    const values = {
      firstName: contactInfo.firstName,
      lastName: contactInfo.lastName,
      organization: contactInfo.organization,
      email: contactInfo.email,
      jobTitle: contactInfo.jobTitle,
      website: contactInfo.website,
      employeeCount: contactInfo.employeeCount,
      primaryInterest: contactInfo.primaryInterest,
      journey,
      answer1: answers[0],
      answer2: answers[1],
      answer3: answers[2],
      answer4: answers[3],
      answer5: answers[4],
      answer6: answers[5],
      score: score + " / 12",
      category: category.title,
      recommendations: recommendationsText,
    };
    let allFound = true;
    Object.entries(values).forEach(([key, value]) => {
      const optional = key === "employeeCount" || key === "website";
      if (!setNativeInput(dubsadoSelectors[key], value, !optional))
        allFound = false;
    });
    return allFound;
  }

  root.addEventListener("change", function (event) {
    if (event.target.name === "ate-journey") {
      journey = journeyOptions[Number(event.target.value)];
    }

    if (event.target.name === "ate-answer") {
      answers[currentStep - 1] = event.target.value;
    }
  });

  root.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;

    if (action === "start") {
      showScreen(contactScreen);
    }

    if (action === "contact-next") {
      const form = root.querySelector("#ate-contact");
      const requiredFields = [...form.querySelectorAll("[required]")];
      const invalid = requiredFields.find((field) => !field.checkValidity());
      if (invalid) {
        invalid.reportValidity();
        return;
      }
      collectContactInfo();
      currentStep = 0;
      showScreen(questionsScreen);
      renderStep();
    }

    if (action === "back" && currentStep > 0) {
      currentStep--;
      renderStep();
    }

    if (action === "next") {
      if (currentStep === 0 && !journey) {
        alert("Please select your B Corp journey stage.");
        return;
      }

      if (currentStep > 0 && !answers[currentStep - 1]) {
        alert("Please select an answer before continuing.");
        return;
      }

      if (currentStep === questions.length) {
        const score = Object.values(answers).reduce(
          (total, answer) => total + points[answer],
          0,
        );
        const category =
          score >= 10
            ? messages.high
            : score >= 6
              ? messages.medium
              : messages.low;
        const recommendationsText =
          questions
            .map((q, index) => ({
              question: q.title,
              service: q.service,
              answer: answers[index],
            }))
            .filter((item) => item.answer !== "Yes")
            .map(
              (item) =>
                `${item.question} — Response: ${item.answer}. Potential ATE support: ${item.service}`,
            )
            .join("\n") ||
          "No immediate areas identified; validate current practices and supporting documentation.";

        const mapped = mapAssessmentToDubsado(
          score,
          category,
          recommendationsText,
        );
        if (!mapped) {
          alert(
            "Some Dubsado fields could not be found. Please check the field selectors before submitting. Your answers are still available on this page.",
          );
          return;
        }
        const nativeSubmit = document.querySelector("#submitButton > button");
        if (!nativeSubmit) {
          alert(
            "We couldn't find Dubsado's native Submit button. Your assessment has not been submitted.",
          );
          return;
        }
        // Prepare the results before submission because Dubsado replaces the
        // form DOM after accepting the submission.
        showResults();
        root
          .querySelector("#ate-submission-confirmation")
          .classList.remove("ate-hidden");
        pendingResultsRoot = createResultsSnapshot();

        // Keep the questionnaire visible until Dubsado confirms completion.
        resultsScreen.classList.add("ate-hidden");
        questionsScreen.classList.remove("ate-hidden");
        nativeSubmit.click();
        return;
      }

      currentStep++;
      renderStep();
    }

    if (action === "restart") {
      currentStep = -1;
      journey = "";
      answers = {};
      contactInfo = {};
      root
        .querySelector("#ate-contact")
        .querySelectorAll("input, select")
        .forEach((field) => (field.value = ""));
      root
        .querySelector("#ate-submission-confirmation")
        .classList.add("ate-hidden");

      delete root.dataset.assessmentScore;
      delete root.dataset.bcorpJourney;
      delete root.dataset.assessmentAnswers;

      showScreen(welcome);
    }
  });
})();
