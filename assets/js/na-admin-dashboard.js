$(document).ready(function () {
  //admin::

  //show modal:
  const deleteSubscriptionButtons = document.querySelectorAll(
    '.na-admin-dashboard-subscription-edit-button-delete'
  );

  const deleteSubscriptionModalCloseButton=document.getElementById('na-admin-dashboard-subscription-delete-subscription-modal-closeModalBtn')

  deleteSubscriptionModalCloseButton?.addEventListener('click', ()=>{
    closeModal()
  })

  // Selecting the modal overlay and modal content separately
  const deleteSubscriptionModalOverlay = document.querySelector(
    '.na-admin-dashboard-subscription-delete-subscription-modal-overlay'
  );
  const deleteSubscriptionModal = document.querySelector(
    '.na-admin-dashboard-subscription-delete-subscription-modal'
  );
  const deleteSubscriptionModalCancelButton = document.getElementById(
    'na-admin-dashboard-subscription-delete-subscription-modal-footer-cancelBtn'
  );
  const deleteSubscriptionModalDeleteButton = document.getElementById(
    'na-admin-dashboard-subscription-delete-subscription-modal-footer-delete-Btn'
  );

  deleteSubscriptionButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (deleteSubscriptionModalOverlay && deleteSubscriptionModal) {
        // Show the overlay
        deleteSubscriptionModalOverlay.style.display = 'flex'; // Ensure the overlay is displayed
        deleteSubscriptionModalOverlay.style.opacity = '1';
        deleteSubscriptionModalOverlay.style.zIndex = '10';

        // Show the modal content
        deleteSubscriptionModal.style.opacity = '1';
        deleteSubscriptionModal.style.zIndex = '1000';
      }
    });
  });

  // Close modal function to hide both overlay and modal
  function closeModal() {
    deleteSubscriptionModalOverlay.style.opacity = '0';
    deleteSubscriptionModalOverlay.style.zIndex = '-1';
    deleteSubscriptionModalOverlay.style.transitionDelay = '0.3s'; // Delay hiding to match fade-out

    deleteSubscriptionModal.style.opacity = '0';
    deleteSubscriptionModal.style.zIndex = '-1';
  }

  deleteSubscriptionModalCancelButton?.addEventListener('click', () => {
    closeModal();
  });
  deleteSubscriptionModalDeleteButton?.addEventListener('click', () => {
    closeModal();
  });

  // Event listener to close modal when clicking outside modal content
  deleteSubscriptionModalOverlay?.addEventListener('click', (event) => {
    if (event.target === deleteSubscriptionModalOverlay) {
      closeModal();
    }
  });

  // subscription page:
  let currentTab = 'subscriptions';
  const subscriptionsPageSubscriptionButton = document.getElementById(
    'pills-subscription-tab'
  );
  const subscriptionsPageRefillButton =
    document.getElementById('pills-refill-tab');

  const subscriptionPageAddNewSubscriptionButton = document.getElementById(
    'na-admin-dashboard-subscription-create-subscription'
  );

  const subscriptionPageAddRefillButton = document.getElementById(
    'na-admin-dashboard-subscription-add-new-refill'
  );

  if (subscriptionsPageSubscriptionButton && subscriptionsPageRefillButton) {
    subscriptionsPageRefillButton?.addEventListener('click', () => {
      currentTab = 'refill';

      if (
        subscriptionPageAddNewSubscriptionButton &&
        subscriptionPageAddRefillButton
      ) {
        subscriptionPageAddNewSubscriptionButton.style.display = 'none';
        subscriptionPageAddRefillButton.style.display = 'block';
      }
    });
    subscriptionsPageSubscriptionButton?.addEventListener('click', () => {
      currentTab = 'subscriptions';
      if (
        subscriptionPageAddNewSubscriptionButton &&
        subscriptionPageAddRefillButton
      ) {
        subscriptionPageAddRefillButton.style.display = 'none';
        subscriptionPageAddNewSubscriptionButton.style.display = 'block';
      }
    });
  }

  // refill card :
  const refillCardDeleteButtons = document.querySelectorAll(
    '.na-admin-dashboard-subscription-refill-card-delete-action'
  );

  //show modal:
  const deleteRefillModalOverlay = document.querySelector(
    '.na-admin-dashboard-subscription-delete-refill-modal-overlay'
  );
  const deleteRefillModal = document.querySelector(
    '.na-admin-dashboard-subscription-delete-refill-modal'
  );

  const deleteRefillModalDeleteButton = document.getElementById(
    'na-admin-dashboard-subscription-delete-refill-modal-footer-delete-Btn'
  );
  const deleteRefillModalCancelButton = document.getElementById(
    'na-admin-dashboard-subscription-delete-refill-modal-footer-cancelBtn'
  );
  const deleteRefillModalCloseButton = document.getElementById(
    'na-admin-dashboard-subscription-delete-refill-modal-closeModalBtn'
  );

  // Function to open the modal
  function openRefillModal() {
    if (deleteRefillModalOverlay && deleteRefillModal) {
      document.body.style.overflowY = 'hidden';
      deleteRefillModalOverlay.style.display = 'flex';
      deleteRefillModalOverlay.style.opacity = '1';
      deleteRefillModalOverlay.style.zIndex = '10';
      deleteRefillModal.style.opacity = '1';
      deleteRefillModal.style.zIndex = '20';
    }
  }

  // Function to close the modal
  function closeRefillModal() {
    document.body.style.overflowY = '';
    if (deleteRefillModalOverlay && deleteRefillModal) {
      deleteRefillModalOverlay.style.opacity = '0';
      deleteRefillModalOverlay.style.zIndex = '-1';
      deleteRefillModalOverlay.style.transitionDelay = '0.3s';
      deleteRefillModal.style.opacity = '0';
      deleteRefillModal.style.zIndex = '-1';
    }
  }

  // Attach open modal event to each delete button
  refillCardDeleteButtons?.forEach((button) =>
    button?.addEventListener('click', openRefillModal)
  );

  // Close modal on delete, cancel, and close button clicks
  [
    deleteRefillModalDeleteButton,
    deleteRefillModalCancelButton,
    deleteRefillModalCloseButton,
  ].forEach((button) => button?.addEventListener('click', closeRefillModal));

  // Close modal when clicking outside the modal content
  deleteRefillModalOverlay?.addEventListener('click', (e) => {
    if (e.target === deleteRefillModalOverlay) closeRefillModal();
  });

  //back to refill page:
  const backToRefillPageButton = document.getElementById(
    'na-admin-dashboard-subscription-refill-page'
  );

  const naAdminSubscriptionTabPanel =
    document.getElementById('pills-subscription');
  const naAdminRefillTabPanel = document.getElementById('pills-refill');

  const subscriptionTab = document.getElementById('pills-subscription-tab');
  const refillTab = document.getElementById('pills-refill-tab');
  backToRefillPageButton?.addEventListener('click', () => {
    if (
      naAdminSubscriptionTabPanel &&
      naAdminRefillTabPanel &&
      subscriptionTab &&
      refillTab
    ) {
      //change tab to refill:
      subscriptionTab.classList.remove('active');
      refillTab.classList.add('active');
      //show tab panel:

      naAdminSubscriptionTabPanel.classList.remove = ('active', 'show');
      // naAdminRefillTabPanel.classList.add = ('active', 'show');
    }
  });

  // Select all dropdown elements with the same class
  const statusSelectElements = document.querySelectorAll(
    '.na-admin-dashboard-subscription-status-select'
  );

  // Function to update select background based on selected option
  function updateStatusBackground(selectElement) {
    if (selectElement.value === 'active') {
      selectElement.classList.remove('inactive');
      selectElement.classList.add('active');
    } else {
      selectElement.classList.remove('active');
      selectElement.classList.add('inactive');
    }
  }

  // Loop through each select element and add the event listener
  statusSelectElements.forEach((select) => {
    // Initial update based on the default value
    updateStatusBackground(select);

    // Update the background when the selection changes
    select.addEventListener('change', () => updateStatusBackground(select));
  });

  //edit btn:
  // Select all edit button containers
  const editButtons = document.querySelectorAll(
    '.na-admin-dashboard-subscription-table-edit-button'
  );

  // Add event listeners to each edit button
  editButtons.forEach((button) => {
    button.addEventListener('click', function (e) {
      // Prevent event propagation to avoid any parent click handler
      e.stopPropagation();

      // Close any open edit option wrappers first
      closeAllEditWrappers();

      // Get the edit button wrapper inside the clicked row
      const editWrapper = button.nextElementSibling;

      // Toggle the 'active' class to show the options for the clicked button
      editWrapper.classList.toggle('active');
    });

    //close modal:
    const editDetailsEditBtns = document.querySelectorAll(
      '.na-admin-dashboard-subscription-edit-button-edit'
    );
    editDetailsEditBtns?.forEach((btn) => {
      btn?.addEventListener('click', () => {
        closeAllEditWrappers();
      });
    });
    const editDetailsDeleteBtns = document.querySelectorAll(
      '.na-admin-dashboard-subscription-edit-button-delete'
    );

    editDetailsDeleteBtns?.forEach((btn) => {
      btn?.addEventListener('click', () => {
        closeAllEditWrappers();
      });
    });
  });

  // Close the edit options if clicked anywhere outside of the edit button or edit wrapper
  document.addEventListener('click', function (e) {
    const isEditButton = e.target.closest(
      '.na-admin-dashboard-subscription-table-edit-button'
    );
    const isEditWrapper = e.target.closest(
      '.na-admin-dashboard-subscription-table-edit-button-wrapper'
    );

    if (!isEditButton && !isEditWrapper) {
      closeAllEditWrappers();
    }
  });

  // Function to close all edit option wrappers
  function closeAllEditWrappers() {
    document
      .querySelectorAll(
        '.na-admin-dashboard-subscription-table-edit-button-wrapper'
      )
      .forEach((wrapper) => {
        wrapper.classList.remove('active');
      });
  }
});
