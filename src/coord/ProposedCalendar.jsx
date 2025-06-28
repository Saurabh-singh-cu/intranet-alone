"use client";

import { useState, useEffect } from "react";
import Select from "react-select";
import styles from "./ProposedCalendar.module.css";
import apiClient from "../config/apiClient";
import Swal from "sweetalert2";
import ProposedCalendarTable from "./ProposedCalendarTable";

const FixedInfoBox = ({
  activityCount,
  remainingBudget,
  budgetList,
  totalSubmittedCount,
}) => (
  <div className={styles.fixedInfoBox}>
    <h3>Summary</h3>
    <div className={styles.infoItem}>
      <span>Cart Events:</span>
      <span>{activityCount}</span>
    </div>
    <div className={styles.infoItem}>
      <span>Total Submitted:</span>
      <span>{totalSubmittedCount}/12</span>
    </div>
    <div className={styles.infoItem}>
      <span>Remaining Slots:</span>
      <span>{12 - totalSubmittedCount}</span>
    </div>
    <div className={styles.infoItem}>
      <span>Remaining Budget:</span>
      <span>₹{budgetList[0]?.actual_budget}</span>
    </div>
  </div>
);

const ProposedCalendar = () => {
  const graduateAttributeOptions = [
    {
      value: "Digital and Technological Skills",
      label: "Digital and Technological Skills",
    },
    { value: "Complex Problem-Solving", label: "Complex Problem-Solving" },
    { value: "Disciplinary Knowledge", label: "Disciplinary Knowledge" },
    { value: "Communication Skills", label: "Communication Skills" },
    { value: "Critical Thinking", label: "Critical Thinking" },
    {
      value: "Environmental Awareness and Action",
      label: "Environmental Awareness and Action",
    },
    {
      value: "Analytical Reasoning / Thinking",
      label: "Analytical Reasoning / Thinking",
    },
    {
      value: "Multicultural Competence and Inclusive Spirit",
      label: "Multicultural Competence and Inclusive Spirit",
    },
    { value: "Research-Related Skills", label: "Research-Related Skills" },
    {
      value: "Coordinating / Collaborating with Others",
      label: "Coordinating / Collaborating with Others",
    },
    {
      value: "Leadership Readiness / Qualities",
      label: "Leadership Readiness / Qualities",
    },
    { value: "Creativity", label: "Creativity" },
    { value: "Empathy", label: "Empathy" },
    {
      value: "Community Engagement and Service",
      label: "Community Engagement and Service",
    },
    {
      value: "Autonomy, Responsibility, and Accountability",
      label: "Autonomy, Responsibility, and Accountability",
    },
    { value: "Value Inculcation", label: "Value Inculcation" },
    {
      value: "Learning How to Learn Skills (Lifelong Learning)",
      label: "Learning How to Learn Skills (Lifelong Learning)",
    },
  ];

  const initialActivityState = {
    type: "",
    event_name: "",
    start_date: "",
    end_date: "",
    proposed_budget: "",
    description: "",
    remarks: "",
    part_count: "",
    category_name: "",
    acted_name: "",
    nsqf_name: "",
    sdg_name: "",
    tech_skill: "",
    other_skill: "",
    selected_activity_types: [],
    selected_graduate_attributes: [],
  };

  const [activities, setActivities] = useState([initialActivityState]);
  const [categories, setCategories] = useState([]);
  const [budgetList, setBudgetList] = useState([]);
  const [depId, setDepId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [regId, setRegId] = useState("");
  const [cart, setCart] = useState([]);
  const [nsqfData, setNsqfData] = useState([]);
  const [actedData, setActedData] = useState([]);
  const [sdgData, setSdgData] = useState([]);
  const [submittedActivities, setSubmittedActivities] = useState([]);

  console.log(budgetList, "BUD");

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const userData = JSON.parse(localStorage.getItem("user"));
        if (userData?.department_id) {
          setDepId(userData.department_id);
          await Promise.all([
            fetchBudget(userData.department_id),
            fetchCategories(),
          ]);
          const userRegId =
            userData?.faculty_advisory_details[0]?.reg_id || userData?.reg_id;
          setRegId(userRegId);
          if (userRegId) {
            await fetchSDGs(userRegId);
            await fetchSubmittedActivities(userRegId);
          }
        }
      } catch (error) {
        console.error("Error loading data", error);
        Swal.fire("Error", "Failed to load initial data.", "error");
      } finally {
        setLoading(false);
      }
    };
    getNsqf();
    getActed();
    loadData();
  }, []);

  const fetchSubmittedActivities = async (regId) => {
    try {
      const response = await apiClient.get(
        `get-submitted-activities/?reg_id=${regId}`
      );
      setSubmittedActivities(response.data || []);
      console.log(response, "et-submitted-activities");
    } catch (error) {
      console.error("Error fetching submitted activities:", error);
      setSubmittedActivities([]);
    }
  };

  const getNsqf = async () => {
    try {
      const response = await apiClient.get("all-nsqf/");
      setNsqfData(response.data || []);
    } catch (error) {
      console.log("Error fetching NSQF data:", error);
    }
  };

  const getActed = async () => {
    try {
      const response = await apiClient.get("all-acted/");
      setActedData(response.data || []);
    } catch (error) {
      console.log("Error fetching ACTED data:", error);
    }
  };

  const fetchSDGs = async (regId) => {
    try {
      setLoading(true);
      const response = await apiClient.get(`/get-entity-sdg/?reg_id=${regId}`);
      setSdgData(response.data?.sdgs || []);
    } catch (error) {
      console.error("Error fetching SDG data:", error);
      Swal.fire("Error", "Failed to load SDG data.", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchBudget = async (departmentId) => {
    try {
      setLoading(true);
      const response = await apiClient.get(
        `get-budget-by-department/${departmentId}/`
      );
      setBudgetList(
        Array.isArray(response.data) ? response.data : [response.data]
      );
      console.log(response, "RESPONSE BUDGET");
    } catch (error) {
      console.log(error?.response?.data?.error || "Error fetching budget");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get(`entity-activities/`);
      setCategories(response.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    const newActivities = [...activities];
    const activityToUpdate = { ...newActivities[index] };

    if (name === "description") {
      const wordCount = value.trim().split(/\s+/).filter(Boolean).length;
      if (wordCount <= 200) {
        activityToUpdate[name] = value;
      } else {
        Swal.fire("Warning", "Description cannot exceed 200 words.", "warning");
        activityToUpdate[name] = value.split(/\s+/).slice(0, 200).join(" ");
      }
    } else if (name === "category_name") {
      // Store the act_id instead of activity_name
      const selectedCategory = categories.find(
        (cat) => cat.activity_name === value
      );
      activityToUpdate[name] = selectedCategory
        ? selectedCategory.act_id
        : value;
    } else if (name === "acted_name") {
      // Store the atd_id instead of atd_fullform
      const selectedActed = actedData.find(
        (acted) => acted.atd_fullform === value
      );
      activityToUpdate[name] = selectedActed ? selectedActed.atd_id : value;
    } else if (name === "nsqf_name") {
      // Store the nsf_id instead of nsf_name
      const selectedNsqf = nsqfData.find((nsqf) => nsqf.nsf_name === value);
      activityToUpdate[name] = selectedNsqf ? selectedNsqf.nsf_id : value;
    } else {
      activityToUpdate[name] = value;
    }

    newActivities[index] = activityToUpdate;
    setActivities(newActivities);
  };

  const handleMultiSelectChange = (index, fieldName, selectedOptions) => {
    const newActivities = [...activities];
    const activityToUpdate = { ...newActivities[index] };
    activityToUpdate[fieldName] = selectedOptions
      ? selectedOptions.map((option) => option.label)
      : [];
    newActivities[index] = activityToUpdate;
    setActivities(newActivities);
  };

  const calculateRemainingBudget = () => {
    const totalBudget = budgetList[0]?.total_budget || 0;
    const totalProposedInCart = cart.reduce(
      (sum, activity) =>
        sum + (Number.parseFloat(activity.proposed_budget) || 0),
      0
    );
    return totalBudget - totalProposedInCart;
  };

  const handleAddToCart = () => {
    const lastActivity = activities[0];
    if (isActivityValid(lastActivity)) {
      if (cart.length + submittedActivities.length >= 12) {
        Swal.fire(
          "Error",
          "You have reached the maximum limit of 12 activities for the academic year.",
          "error"
        );
        return;
      }
      setCart([...cart, lastActivity]);
      setActivities([initialActivityState]);
    } else {
      Swal.fire(
        "Error",
        "Please fill all required fields before adding to cart.",
        "error"
      );
    }
  };

  const isActivityValid = (activity) => {
    return (
      activity.type &&
      activity.category_name &&
      activity.event_name &&
      activity.start_date &&
      activity.end_date &&
      activity.proposed_budget &&
      activity.description &&
      activity.part_count
    );
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    if (cart.length === 0) {
      Swal.fire(
        "Error",
        "Your cart is empty. Please add activities before submitting.",
        "error"
      );
      setLoading(false);
      return;
    }

    const validatedActivities = cart.map((activity) => ({
      reg_id: regId,
      department: depId,
      activity_type: activity.type,
      event_name: activity.event_name,
      start_date: activity.start_date,
      end_date: activity.end_date,
      proposed_budget: Number.parseFloat(activity.proposed_budget),
      description: activity.description,
      part_count: Number.parseInt(activity.part_count) || null,
      remarks: activity.remarks || null,
      // Map to backend field names
      act_id: activity.category_name || null, // Activity category ID
      atd_id: activity.acted_name || null, // ACTED ID
      nsf_id: activity.nsqf_name || null, // NSQF ID
      sdg: activity.sdg_name || null, // SDG ID
      // Add the new skill fields as strings
      tech_skill: activity.tech_skill || null,
      other_skill: activity.other_skill || null,
      // Convert arrays to comma-separated strings
      selected_activity_types:
        activity.selected_activity_types &&
        activity.selected_activity_types.length > 0
          ? activity.selected_activity_types.join(", ")
          : null,
      selected_graduate_attributes:
        activity.selected_graduate_attributes &&
        activity.selected_graduate_attributes.length > 0
          ? activity.selected_graduate_attributes.join(", ")
          : null,
    }));

    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const correctAnswer = num1 + num2;

    const { value: userAnswer } = await Swal.fire({
      title: "Confirmation",
      text: `To confirm, solve this: ${num1} + ${num2} = ?`,
      input: "text",
      inputPlaceholder: "Enter your answer",
      showCancelButton: true,
      confirmButtonText: "Submit",
      preConfirm: (value) => {
        if (Number.parseInt(value) !== correctAnswer) {
          Swal.showValidationMessage("Incorrect answer. Try again!");
        }
      },
    });

    if (!userAnswer) {
      setLoading(false);
      return;
    }

    try {
      console.log("Submitting payload:", validatedActivities);
      const response = await apiClient.post(
        `create-proposed-calendar/?reg_id=${regId}`,
        validatedActivities
      );

      if (response.status === 201) {
        Swal.fire(
          "Success",
          "Proposed calendar submitted successfully!",
          "success"
        );
        setActivities([initialActivityState]);
        setCart([]);
        if (depId) fetchBudget(depId);
        if (regId) fetchSubmittedActivities(regId);
      } else {
        throw new Error(response.data?.detail || "Failed to submit.");
      }
    } catch (error) {
      const errorMessage =
        error?.response?.data?.errors?.[0]?.error ||
        error?.response?.data?.detail ||
        error.message ||
        "Submission failed. Please try again.";
      Swal.fire("Error", errorMessage, "error");
      console.log("Submission Error:", error);
      console.log("Submission Error Details:", error?.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const currentActivity = activities[0] || initialActivityState;
  const totalSubmittedCount = submittedActivities.length;
  const canAddMore = totalSubmittedCount < 12;
  const remainingSlotsCount = 12 - totalSubmittedCount;

  const getSelectedOptionsForMultiSelect = (options, selectedNames) => {
    if (!selectedNames || selectedNames.length === 0) {
      return [];
    }
    return options.filter((option) => selectedNames.includes(option.label));
  };

  const getSdgNameById = (sdgId) => {
    const foundSdg = sdgData.find((sdg) => sdg.sdg_id === sdgId);
    return foundSdg ? foundSdg.name : sdgId;
  };

  const getCategoryNameById = (actId) => {
    const foundCategory = categories.find((cat) => cat.act_id === actId);
    return foundCategory ? foundCategory.activity_name : actId;
  };

  const getActedNameById = (atdId) => {
    const foundActed = actedData.find((acted) => acted.atd_id === atdId);
    return foundActed ? foundActed.atd_fullform : atdId;
  };

  const getNsqfNameById = (nsfId) => {
    const foundNsqf = nsqfData.find((nsqf) => nsqf.nsf_id === nsfId);
    return foundNsqf ? foundNsqf.nsf_name : nsfId;
  };

  const remainingBudgetFromCart = calculateRemainingBudget();

  return (
    <div className={styles.pageContainer}>
      <div className={styles.container}>
        <h1 className={styles.mainTitle}>Proposed Calendar</h1>

        <div className={styles.countInfo}>
          <div className={styles.countItem}>
            <span>Total Submitted Activities:</span>
            <span className={styles.countValue}>{totalSubmittedCount}/12</span>
          </div>
          {canAddMore && (
            <div className={styles.warningMessage}>
              You can add {remainingSlotsCount} more activities for this
              academic year.
            </div>
          )}
          {!canAddMore && (
            <div className={styles.maxReachedMessage}>
              You have reached the maximum limit of 12 activities for the
              academic year.
            </div>
          )}
        </div>

        <div className={styles.budgetInfo}>
          <div className={styles.budgetItem}>
            <span>Total Budget:</span>
            <span className={styles.budgetValue}>
              ₹{budgetList[0]?.total_budget || "0"}
            </span>
          </div>
          <div className={styles.budgetItem}>
            <span>Remaining Budget (after cart):</span>
            <span className={styles.budgetValue}>
              ₹{budgetList[0]?.actual_budget}
            </span>
          </div>
          <div className={styles.budgetItem}>
            <span>Proposed Budget (after cart):</span>
            <span className={styles.budgetValue}>
              ₹{budgetList[0]?.total_proposed}
            </span>
          </div>
        </div>

        {canAddMore && (
          <>
            <div className={styles.warningMessage}>
              Warning: After making a final submit, you will not be allowed to
              add more activities.
            </div>
            <h2 className={styles.activityTitle}>New Events</h2>
            <form
              className={styles.formScroller}
              onSubmit={(e) => e.preventDefault()}
            >
              <div className={styles.activityForm}>
                <div className={styles.formGroup}>
                  <label htmlFor="type">Type of Activity:</label>
                  <select
                    id="type"
                    name="type"
                    value={currentActivity.type}
                    onChange={(e) => handleInputChange(0, e)}
                    required
                    className={styles.selectField}
                  >
                    <option value="">Select Type</option>
                    <option value="Flagship">Flagship</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Regular">Regular</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="category_name">Activity Category:</label>
                  <select
                    id="category_name"
                    name="category_name"
                    value={currentActivity.category_name}
                    onChange={(e) => handleInputChange(0, e)}
                    required
                    className={styles.selectField}
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option
                        key={category.act_id}
                        value={category.activity_name}
                      >
                        {category.activity_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="tech_skill">Tech Skills:</label>
                  <input
                    id="tech_skill"
                    name="tech_skill"
                    type="text"
                    placeholder="Add Tech Skills..."
                    value={currentActivity.tech_skill}
                    onChange={(e) => handleInputChange(0, e)}
                    className={styles.inputField}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="other_skill">Other Skills:</label>
                  <input
                    id="other_skill"
                    name="other_skill"
                    type="text"
                    placeholder="Add Other Skills..."
                    value={currentActivity.other_skill}
                    onChange={(e) => handleInputChange(0, e)}
                    className={styles.inputField}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="selected_graduate_attributes">
                    Primary Graduate Attribute (select multiple):
                  </label>
                  <Select
                    id="selected_graduate_attributes"
                    name="selected_graduate_attributes"
                    options={graduateAttributeOptions}
                    isMulti
                    className="react-select-container"
                    classNamePrefix="react-select"
                    value={getSelectedOptionsForMultiSelect(
                      graduateAttributeOptions,
                      currentActivity.selected_graduate_attributes
                    )}
                    onChange={(selectedOpts) =>
                      handleMultiSelectChange(
                        0,
                        "selected_graduate_attributes",
                        selectedOpts
                      )
                    }
                    aria-label="Primary Graduate Attribute Developed"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="acted_name">ACTED:</label>
                  <select
                    id="acted_name"
                    name="acted_name"
                    value={currentActivity.acted_name}
                    onChange={(e) => handleInputChange(0, e)}
                    className={styles.selectField}
                  >
                    <option value="">Select ACTED</option>
                    {actedData.map((acted) => (
                      <option key={acted.atd_id} value={acted.atd_fullform}>
                        {acted.atd_fullform}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="nsqf_name">NSQF:</label>
                  <select
                    id="nsqf_name"
                    name="nsqf_name"
                    value={currentActivity.nsqf_name}
                    onChange={(e) => handleInputChange(0, e)}
                    className={styles.selectField}
                  >
                    <option value="">Select NSQF</option>
                    {nsqfData.map((nsqf) => (
                      <option key={nsqf.nsf_id} value={nsqf.nsf_name}>
                        {nsqf.nsf_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="sdg_name">SDG:</label>
                  <select
                    id="sdg_name"
                    name="sdg_name"
                    value={currentActivity.sdg_name}
                    onChange={(e) => handleInputChange(0, e)}
                    className={styles.selectField}
                  >
                    <option value="">Select SDG</option>
                    {sdgData.map((sdg) => (
                      <option key={sdg.sdg_id} value={sdg.sdg_id}>
                        {sdg.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="proposed_budget">Proposed Budget:</label>
                  <input
                    id="proposed_budget"
                    type="number"
                    name="proposed_budget"
                    placeholder="Enter Budget"
                    value={currentActivity.proposed_budget}
                    onChange={(e) => handleInputChange(0, e)}
                    min="0"
                    required
                    className={styles.inputField}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="part_count">Participant Count:</label>
                  <input
                    id="part_count"
                    type="number"
                    name="part_count"
                    placeholder="Enter Participant count"
                    value={currentActivity.part_count}
                    onChange={(e) => handleInputChange(0, e)}
                    min="0"
                    required
                    className={styles.inputField}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="event_name">Event Name:</label>
                  <input
                    id="event_name"
                    placeholder="Enter event name"
                    type="text"
                    name="event_name"
                    value={currentActivity.event_name}
                    onChange={(e) => handleInputChange(0, e)}
                    required
                    className={styles.inputField}
                  />
                </div>
                <div className={styles.dateGroup}>
                  <div className={styles.formGroup}>
                    <label htmlFor="start_date">Start Date:</label>
                    <input
                      id="start_date"
                      type="date"
                      name="start_date"
                      min={new Date().toISOString().split("T")[0]}
                      value={currentActivity.start_date}
                      onChange={(e) => handleInputChange(0, e)}
                      required
                      className={styles.inputField}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="end_date">End Date:</label>
                    <input
                      id="end_date"
                      type="date"
                      name="end_date"
                      min={
                        currentActivity.start_date ||
                        new Date().toISOString().split("T")[0]
                      }
                      value={currentActivity.end_date}
                      onChange={(e) => handleInputChange(0, e)}
                      required
                      className={styles.inputField}
                    />
                  </div>
                </div>
                <div className={styles.formGroupFullWidth}>
                  <label htmlFor="description">Description:</label>
                  <textarea
                    id="description"
                    placeholder="Give a brief description. (Max 200 words)"
                    name="description"
                    value={currentActivity.description}
                    onChange={(e) => handleInputChange(0, e)}
                    required
                    className={styles.textareaField}
                  />
                  <p className={styles.wordCount}>
                    {currentActivity.description
                      ? currentActivity.description
                          .trim()
                          .split(/\s+/)
                          .filter(Boolean).length
                      : 0}{" "}
                    / 200
                  </p>
                </div>
                <div className={styles.buttonGroup}>
                  <button
                    type="button"
                    className={styles.addToCartButton}
                    onClick={handleAddToCart}
                    disabled={loading}
                  >
                    Add to List
                  </button>
                </div>
              </div>
            </form>
          </>
        )}

        <div className={styles.tableContainer}>
          <h3>Activities Overview</h3>
          <div className={styles.tableWrapper}>
            <table className={styles.activitiesTable}>
              <thead>
                <tr>
                  <th>Event Name</th>
                  <th>Type</th>
                  <th>Budget</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Tech Skills</th>
                  <th>Other Skills</th>
                  <th>SDGs</th>
                  <th>ACTED</th>
                  <th>NSQF</th>
                  {canAddMore && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {cart.map((activity, index) => (
                  <tr key={index}>
                    <td data-label="Event Name">{activity.event_name}</td>
                    <td data-label="Type">{activity.type}</td>
                    <td data-label="Budget">₹{activity.proposed_budget}</td>
                    <td data-label="Start Date">{activity.start_date}</td>
                    <td data-label="End Date">{activity.end_date}</td>
                    <td data-label="Tech Skills">
                      {activity.tech_skill || "-"}
                    </td>
                    <td data-label="Other Skills">
                      {activity.other_skill || "-"}
                    </td>
                    <td data-label="SDGs">
                      {getSdgNameById(activity.sdg_name)}
                    </td>
                    <td data-label="ACTED">
                      {getActedNameById(activity.acted_name)}
                    </td>
                    <td data-label="NSQF">
                      {getNsqfNameById(activity.nsqf_name)}
                    </td>
                    {canAddMore && (
                      <td data-label="Actions">
                        <button
                          onClick={() => removeFromCart(index)}
                          className={styles.removeButton}
                          disabled={loading}
                        >
                          Remove
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            {cart.length === 0 && (
              <div className={styles.emptyTable}>
                No activities added yet. Add some activities to see them here.
              </div>
            )}
          </div>
        </div>
        <div className={styles.calendetTable}>
          <ProposedCalendarTable />
        </div>
      </div>
      <div className={styles.infoBox}>
        <FixedInfoBox
          activityCount={cart.length}
          remainingBudget={remainingBudgetFromCart}
          budgetList={budgetList}
          totalSubmittedCount={totalSubmittedCount}
        />
        {canAddMore && (
          <div className={styles.cartContainer}>
            <h3>Events Added</h3>
            {cart.map((activity, index) => (
              <div key={index} className={styles.cartItem}>
                <div className={styles.cartItemDetails}>
                  <span className={styles.cartItemName}>
                    {activity.event_name}
                  </span>
                  <div className={styles.cartItemTags}>
                    {activity.tech_skill && (
                      <span className={styles.tagItem}>
                        Tech: {activity.tech_skill}
                      </span>
                    )}
                    {activity.other_skill && (
                      <span className={styles.tagItem}>
                        Other: {activity.other_skill}
                      </span>
                    )}
                    {activity.acted_name && (
                      <span className={styles.tagItem}>
                        ACTED: {getActedNameById(activity.acted_name)}
                      </span>
                    )}
                    {activity.nsqf_name && (
                      <span className={styles.tagItem}>
                        NSQF: {getNsqfNameById(activity.nsqf_name)}
                      </span>
                    )}
                    {activity.sdg_name && (
                      <span className={styles.tagItem}>
                        SDG: {getSdgNameById(activity.sdg_name)}
                      </span>
                    )}
                    {activity.selected_activity_types &&
                      activity.selected_activity_types.length > 0 && (
                        <span className={styles.tagItem}>
                          Activity Types:{" "}
                          {activity.selected_activity_types.join(", ")}
                        </span>
                      )}
                    {activity.selected_graduate_attributes &&
                      activity.selected_graduate_attributes.length > 0 && (
                        <span className={styles.tagItem}>
                          Grad Attributes:{" "}
                          {activity.selected_graduate_attributes.join(", ")}
                        </span>
                      )}
                  </div>
                </div>
                <div className={styles.cartItemActions}>
                  <span className={styles.cartItemBudget}>
                    ₹{activity.proposed_budget}
                  </span>
                  <button
                    onClick={() => removeFromCart(index)}
                    className={styles.removeFromCartButton}
                    disabled={loading}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className={styles.submitButton}
              onClick={handleSubmit}
              disabled={cart.length === 0 || loading}
            >
              {loading ? "Submitting..." : "Submit All Events"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProposedCalendar;
