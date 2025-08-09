$(document).ready(function () {
  // nice select
  $(".bi-profile--settings--page--wrapper select").niceSelect();
  $(".bi-artist--investment--accordion select").niceSelect();
  $(".bi-products--details--common--input--wrapper select").niceSelect();
  $(".bi-billing--form--common--fieldset select").niceSelect();


  // initializing AOS
  AOS.init({
    once: true,
    disable: "mobile",
    duration: 1000,
  });

  //  open notification window
  const NotificationWindow = (btn, wrapper) => {
    const notificationBtn = document.querySelector(btn);

    const notificationScreen = document.querySelector(wrapper);
    if (notificationBtn && notificationScreen) {
      notificationBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        notificationScreen.classList.toggle("active");
      });

      document.addEventListener("click", (event) => {
        if (
          !notificationScreen.contains(event.target) &&
          !notificationScreen.contains(event.target)
        ) {
          notificationScreen.classList.remove("active");
        }
      });
    }
  };
  NotificationWindow(
    ".dashboard-notification--icon",
    ".dashboard-notification--screen"
  );

  // Password field visibility
  const togglePasswordVisibility = (btns) => {
    const passwordToggleBtns = document.querySelectorAll(btns);

    if (passwordToggleBtns) {
      passwordToggleBtns.forEach((passwordToggleBtn) => {
        passwordToggleBtn.addEventListener("click", (e) => {
          e.preventDefault();

          // Toggle the password visibility
          const passwordField =
            passwordToggleBtn.parentElement.querySelector("input");

          if (passwordField.type === "password") {
            // Show the password and change the icon to "eye-off"
            passwordField.type = "text";
            passwordToggleBtn.innerHTML = `<i class="fa-regular fa-eye"></i>`;
          } else {
            // Hide the password and change the icon back to "eye"
            passwordField.type = "password";
            passwordToggleBtn.innerHTML = `
                  <i class="fa-regular fa-eye-slash"></i>
                  `;
          }
        });
      });
    }
  };

  // SwiperJs  For signup and signin page
  togglePasswordVisibility(".show-password--btn");

  const authPagesSwiper = () => {
    var swiper = new Swiper(".auth-page--swiper", {
      pagination: {
        el: ".swiper-pagination",
        clickable: true, // Makes pagination clickable
        // dynamicBullets: true,
      },
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      loop: true, // Loops the slides
    });
  };
  authPagesSwiper();
  // Swiper Js product details page thumbnails
  const productDetailsPageSwiper = () => {
    const swiperThumbs = new Swiper(".bi-product--details--thumbs--swiper", {
      loop: true,
      spaceBetween: 10,
      slidesPerView: 4,
      freeMode: true,
      watchSlidesProgress: true,
      navigation: {
        nextEl: ".custom--next",
        prevEl: ".custom--prev",
      },
    });

    const swiperMain = new Swiper(".bi-product--details--preview--swiper", {
      loop: true,
      spaceBetween: 10,
      thumbs: {
        swiper: swiperThumbs,
      },
    });
  };

  productDetailsPageSwiper();

  function initializeOTPInput(selector) {
    const inputFields = document.querySelectorAll(selector);

    inputFields.forEach((field) => {
      field.addEventListener("input", handleInput);
      field.addEventListener("keydown", handleBackspace);
    });

    function handleInput(e) {
      let inputField = e.target;
      if (inputField.value.length >= 1) {
        let nextField = inputField.nextElementSibling;
        if (nextField) {
          nextField.focus();
        }
      }
    }

    function handleBackspace(e) {
      if (e.key === "Backspace" && e.target.value === "") {
        let prevField = e.target.previousElementSibling;
        if (prevField) {
          prevField.focus();
        }
      }
    }
  }

  // Initialize the OTP input fields
  initializeOTPInput("input.bi-common--otp--field");

  // selected artists today out 0/4 max four can be selected
  const selectArtist = () => {
    const selectedArtistArea = document.querySelector(
      ".bi-common--discover--page--selected--artist--lists"
    );
    const allArtistsListArea = document.querySelector(
      ".bi-common--discover--page--artist--lists"
    );
    const countDisplay = document.querySelector(
      ".bi-total--artist--selected--count"
    );

    if (allArtistsListArea) {
      const artists = document.querySelectorAll(
        ".bi-common--discover--page--artist--card"
      );

      artists.forEach((item) => {
        item.addEventListener("click", () => {
          // Check if the maximum limit (4) is reached
          if (selectedArtistArea.children.length < 4) {
            // Check if the artist is already selected
            const artistId = item.dataset.artistId;
            const alreadySelected = Array.from(
              selectedArtistArea.children
            ).some(
              (selectedItem) => selectedItem.dataset.artistId === artistId
            );

            if (!alreadySelected) {
              const selectedClone = item.cloneNode(true); // Clone the artist card
              selectedClone.dataset.artistId = artistId; // Set the data attribute on the cloned item
              selectedArtistArea.classList.add("items-added");
              selectedArtistArea.appendChild(selectedClone); // Append the clone

              // Update the artist count display
              updateArtistCount();
            } else {
              console.log("Artist already selected");
            }
          } else {
            console.log("Artist already selected");
          }
        });
      });
    }

    const updateArtistCount = () => {
      const totalSelected = selectedArtistArea.children.length;
      countDisplay.style.display = "block"; // Show the count display
      countDisplay.textContent = `${totalSelected}/4 Artists Selected Today`;
    };
  };

  selectArtist();

  // product quantity increment and decrement
  const quantityCounter = () => {
    const quantityBox = document.querySelectorAll(".bi-common-quantity--box");

    if (quantityBox.length > 0) {
      const decBtns = document.querySelectorAll(".quantity--btn.dec");
      const incBtns = document.querySelectorAll(".quantity--btn.inc");

      // Decrement button functionality
      decBtns.forEach((decBtn, index) => {
        decBtn.addEventListener("click", () => {
          const input = decBtn.parentNode.querySelector("input");
          let currentValue = parseInt(input.value, 10);

          if (currentValue > 1) {
            input.value = currentValue - 1;
          }
        });
      });

      // Increment button functionality
      incBtns.forEach((incBtn, index) => {
        incBtn.addEventListener("click", () => {
          const input = incBtn.parentNode.querySelector("input");
          let currentValue = parseInt(input.value, 10);

          input.value = currentValue + 1;
        });
      });
    }
  };

  quantityCounter();

  // paly music button functionality in modal in discover page in listener and artist

  const playButtonClick = () => {
    const wrapper = document.querySelector(
      ".bi-music--modal--music--player--section"
    );
    const playButton = document.querySelector(".bi-play--button--wrapper");
    const musicSection = document.querySelector(
      ".bi-modal--music--player--section"
    );

    if (wrapper) {
      playButton.addEventListener("click", () => {
        playButton.classList.add("removed");
        musicSection.classList.add("opened");
      });

      // Reset button and music section visibility when the modal closes
      const modal = document.getElementById("bi-listen--music--modal");
      modal.addEventListener("hidden.bs.modal", () => {
        playButton.classList.remove("removed");
        musicSection.classList.remove("opened");
      });
    }
  };

  // Initialize the functionality
  playButtonClick();

  const customMusicPlayer = (audioArray) => {
    const audio = document.querySelector("[data-song-audio-player]");
    const currentSongCurrentTimeDisplay = document.querySelector(
      "[data-song-current-time]"
    );
    const currentSongProgressBar = document.querySelector(
      "[data-song-current-progress]"
    );
    const currentSongDurationDisplay = document.querySelector(
      "[data-song-duration]"
    );
    const shuffleBtn = document.querySelector("[data-shuffle-btn]");
    const prevBtn = document.querySelector("[data-prev-btn]");
    const playPauseBtn = document.querySelector("[data-play-pause-btn]");
    const nextBtn = document.querySelector("[data-next-btn]");
    const repeatBtn = document.querySelector("[data-repeat-btn]");
    const songNameDisplay = document.querySelector("[data-artist-song-name]");
    const featuredArtistDisplay = document.querySelector(
      "[data-featured-artist-name]"
    );

    const stopSongModal = document.querySelector(".bi-mmodal--close");

    if (
      audio &&
      currentSongCurrentTimeDisplay &&
      currentSongProgressBar &&
      currentSongDurationDisplay &&
      shuffleBtn &&
      prevBtn &&
      playPauseBtn &&
      nextBtn &&
      repeatBtn &&
      songNameDisplay &&
      featuredArtistDisplay &&
      stopSongModal
    ) {
      let currentSongIndex = 0;
      let isShuffled = false;
      let isRepeating = false;

      const audioLists = audioArray;

      // Format time to mm:ss
      const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
      };

      // Load song function
      const loadSong = () => {
        audio.src = audioLists[currentSongIndex].src;
        songNameDisplay.innerText = audioLists[currentSongIndex].songName;
        featuredArtistDisplay.innerText =
          audioLists[currentSongIndex].featuredArtist;
        // Set current time display to 0:00 initially
        currentSongCurrentTimeDisplay.innerText = formatTime(0);

        // Wait for metadata to load to get the duration
        audio.addEventListener("loadedmetadata", () => {
          currentSongDurationDisplay.innerText = formatTime(audio.duration);
        });
      };

      // Update time and progress bar
      const updateProgress = () => {
        const currentTime = audio.currentTime;
        const duration = audio.duration;

        // Check if currentTime and duration are finite numbers
        if (isFinite(currentTime) && isFinite(duration)) {
          currentSongCurrentTimeDisplay.innerText = formatTime(currentTime);
          currentSongDurationDisplay.innerText = formatTime(duration);
          currentSongProgressBar.value = (currentTime / duration) * 100;
        }
      };

      // Play/Pause functionality
      const togglePlayPause = () => {
        if (audio.paused) {
          audio.play();
          playPauseBtn
            .querySelector("i")
            .classList.replace("fa-play", "fa-pause");
        } else {
          audio.pause();
          playPauseBtn
            .querySelector("i")
            .classList.replace("fa-pause", "fa-play");
        }
      };
      //  when modal is closed
      stopSongModal.addEventListener("click", () => {
        audio.pause();
        playPauseBtn
          .querySelector("i")
          .classList.replace("fa-pause", "fa-play");
      });
      // Next Song functionality
      const nextSong = () => {
        currentSongIndex = isShuffled
          ? getRandomIndex()
          : (currentSongIndex + 1) % audioLists.length;
        loadSong();
        audio.play();
      };

      // Previous Song functionality
      const prevSong = () => {
        currentSongIndex =
          (currentSongIndex - 1 + audioLists.length) % audioLists.length;
        loadSong();
        audio.play();
      };

      // Shuffle functionality
      const toggleShuffle = () => {
        isShuffled = !isShuffled;
        shuffleBtn.classList.toggle("active", isShuffled);
      };

      // Repeat functionality
      const toggleRepeat = () => {
        isRepeating = !isRepeating;
        repeatBtn.classList.toggle("active", isRepeating);
      };

      // Get a random index for shuffle
      const getRandomIndex = () =>
        Math.floor(Math.random() * audioLists.length);

      // Event listeners
      playPauseBtn.addEventListener("click", togglePlayPause);
      nextBtn.addEventListener("click", nextSong);
      prevBtn.addEventListener("click", prevSong);
      shuffleBtn.addEventListener("click", toggleShuffle);
      repeatBtn.addEventListener("click", toggleRepeat);

      // Update the time display and progress bar as the song plays
      audio.addEventListener("timeupdate", updateProgress);

      // When the song ends, move to the next song or repeat
      audio.addEventListener("ended", () => {
        if (isRepeating) {
          audio.currentTime = 0;
          audio.play();
        } else {
          nextSong();
        }
      });

      // Load the initial song
      loadSong();
    }
  };

  const audios = [
    {
      src: "../../assets/audios/VFwmKL5OL-Q128.mp3",
      featuredArtist: "The Weekn & Lily Rose Depp & JENNIE",
      songName: "One of the girl",
    },
    {
      src: "../../assets/audios/Ed Sheeran - Shape of You (Official Music Video).mp3",
      featuredArtist: "Ed Sheeran",
      songName: "Shape of You",
    },
    {
      src: "../../assets/audios/Justin Bieber - Baby ft. Ludacris.mp3",
      featuredArtist: "Justin Bieber & Ludacris",
      songName: "Baby",
    },
    {
      src: "../../assets/audios/VFwmKL5OL-Q128.mp3",
      featuredArtist: "The Weekn & Lily Rose Depp & JENNIE",
      songName: "One of the girl",
    },
  ];

  customMusicPlayer(audios);

  // counters

  const counter = () => {
    if (document.querySelector('.bi--counter--value')) {
      $(".bi--counter--value").counterUp({
        delay: 10,
        time: 3000,
      });
    }
  };
  counter();

  // open the add new card info form

  const addNewCardInfo = () => {
    const addNewCardBtn = document.querySelector(
      '.bi-add--new--card--info--btn'
    );
    const addNewCardForm = document.querySelector('.bi-add--new--card--form');
    if (addNewCardBtn && addNewCardForm) {
      addNewCardBtn.addEventListener('click', () => {
        addNewCardForm.classList.toggle('open');
      });
    }
  };
  addNewCardInfo();

  // upload profile image in settings
  const avatarUploader = (input, preview) => {
    const profile_image_upload_input = document.querySelector(input);
    const profile_image_preview = document.querySelector(preview);

    //  console.log(profile_image_upload_input)
    //    console.log(profile_image_preview)

    if (profile_image_upload_input && profile_image_preview) {
      const handleFiles = (files) => {
        if (files.length > 0) {
          const file = files[0];
          console.log(file);
          const reader = new FileReader();
          reader.onload = function (e) {
            profile_image_preview.querySelector("img").src = e.target.result;
          };
          reader.readAsDataURL(file);
        }
      };

      profile_image_upload_input.addEventListener("change", (e) => {
        handleFiles(e.target.files);
      });
    }
  };
  // initialize for artist profile settings page


  avatarUploader('#upload--avatar', '.bi--user--avatar--preview');

  const apexChartArtist = () => {
    const wrapper = document.querySelector(
      '.bi-artist--investment--graph--wrapper'
    );
    if (wrapper) {
      const options = {
        series: [
          {
            name: "Holiday",
            data: [4, 3, 10, 9, 29, 19, 22, 9, 12, 7, 19, 5, 13, 9, 17, 2, 7, 5],
          },
        ],
        chart: {
          height: 350,
          type: 'line',
        },
        stroke: {
          width: 4,
          colors: ["#024CDA"], // Set the line color here
        },
        xaxis: {
          type: 'datetime',
          categories: [

            "1/11/2024", "2/11/2024", "3/11/2024", "4/11/2024", "5/11/2024",
            "6/11/2024", "7/11/2024", "8/11/2024", "9/11/2024", "10/11/2024",
            "11/11/2024", "12/11/2024", "1/11/2025", "2/11/2025", "3/11/2025",
            "4/11/2025", "5/11/2025", "6/11/2025",
          ],
          tickAmount: 10,
          labels: {
            formatter: function (value, timestamp, opts) {
              return opts.dateFormatter(new Date(timestamp), 'dd MMM yyyy');
            },
          },
        },
        fill: {

          type: "solid", // Change fill type to solid
          opacity: 1, // Set opacity to full to remove gradient effect
        },
      };
  
      document.querySelectorAll(".artist__investment__graph").forEach((graphDiv) => {
        const chart = new ApexCharts(graphDiv, options);
        chart.render();
      });

    }
  };
  
  apexChartArtist();
  
  function drawGeoChart() {
    const wrapper = document.querySelector(".bi-artist--dashboard--insights--overview--section--map");
    if(wrapper){
      google.charts.load('current', {
        'packages': ['geochart'],
      });
      google.charts.setOnLoadCallback(function () {
        var data = google.visualization.arrayToDataTable([
          ['Country', 'Listener'],
          ['Germany', 281],
          ['Brazil', 108],
          ['Canada', 81],
          ['India', 27],
          ['Australia', 16],
          ['Russia', 500],
          ['Bangladesh', 1000],
          ['United States', 2000],
          ['Argentina', 650],
        ]);
    
        var options = {
          region: 'world',  
          displayMode: 'regions',
          colorAxis: { colors: ['#FCE643', '#3BC9DB', '#DA77F2' , '#32D583', '#8098F9'] }, // Color range for countries
          backgroundColor: '#ffffff', // Background color of the chart
          datalessRegionColor: '#ffffff', // Color for regions without data
          defaultColor: '#DA77F2', // Default color for countries
        };
    
        var chart = new google.visualization.GeoChart(document.getElementById('map'));
    
        chart.draw(data, options);
      });
    }
  }
  
  // Call the function to draw the chart
  drawGeoChart();
  
  
  // initialize for listener profile settings page

  avatarUploader('#upload--avatar', '.bi-listener--avatar--upload--side');
















  // ============================= ::Bishal Code Ends here:: ==========================

  // select



  $(" .sm--featured-artist-and-metrics-select-container select").niceSelect();
  $(" .sm--withdraw-form-account select").niceSelect();
  $(" .sm--accordion-body-month-select select").niceSelect();
  $(" .sm--investToken-bet select").niceSelect();



  // counter

  if (document.querySelector('.counter-up')) {
    $('.counter-up').counterUp({
      delay: 10,
      time: 3000,
    });
  }

  // engage song summary
  //  appex chart for listener home

  const appexChartListener = () => {
    const wrapper = document.querySelector("#engage-song-summary");
    if (wrapper) {
      var options = {
        series: [
          {
            name: "Songs Name",
            data: [
              4, 3, 10, 9, 29, 19, 22, 9, 12, 7, 19, 5, 13, 9, 17, 2, 7, 5,
            ],
          },
        ],
        chart: {
          height: 350,
          type: "line",
        },

        stroke: {
          width: 4,
        },
        xaxis: {
          type: "datetime",
          categories: [
            "1/11/2024",
            "2/11/2024",
            "3/11/2024",
            "4/11/2024",
            "5/11/2024",
            "6/11/2024",
            "7/11/2024",
            "8/11/2024",
            "9/11/2024",
            "10/11/2024",
            "11/11/2024",
            "12/11/2024",
            "1/11/2025",
            "2/11/2025",
            "3/11/2025",
            "4/11/2025",
            "5/11/2025",
            "6/11/2025",
          ],
          tickAmount: 10,
          labels: {
            formatter: function (value, timestamp, opts) {
              return opts.dateFormatter(new Date(timestamp), "dd MMM yyyy");
            },
          },
        },

        fill: {
          type: "",
          gradient: {
            shade: "dark",

            shadeIntensity: 1,
            type: "horizontal",
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100, 100, 100],
          },
        },
      };

      var chart = new ApexCharts(
        document.querySelector("#engage-song-summary"),
        options
      );
      chart.render();
    }
  };


  const appexChartListenerTrendingSong = () => {
    const wrapper = document.querySelector('#sm--accordion-body-chart');
    if (wrapper) {
      var options = {
        series: [
          {
            name: 'Songs Name',
            data: [
              4, 3, 10, 9, 29, 19, 22, 9, 12, 7, 19, 5, 13, 9, 17, 2, 7, 5,
            ],
          },
        ],
        chart: {
          height: 350,
          type: 'line',
        },

        stroke: {
          width: 4,
        },
        xaxis: {
          type: 'datetime',
          categories: [
            '1/11/2024',
            '2/11/2024',
            '3/11/2024',
            '4/11/2024',
            '5/11/2024',
            '6/11/2024',
            '7/11/2024',
            '8/11/2024',
            '9/11/2024',
            '10/11/2024',
            '11/11/2024',
            '12/11/2024',
            '1/11/2025',
            '2/11/2025',
            '3/11/2025',
            '4/11/2025',
            '5/11/2025',
            '6/11/2025',
          ],
          tickAmount: 10,
          labels: {
            formatter: function (value, timestamp, opts) {
              return opts.dateFormatter(new Date(timestamp), 'dd MMM yyyy');
            },
          },
        },

        fill: {
          type: '',
          gradient: {
            shade: 'dark',
            shadeIntensity: 1,
            type: 'horizontal',
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100, 100, 100],
          },
        },
      };

      var chart = new ApexCharts(
        document.querySelector('#sm--accordion-body-chart'),
        options
      );
      chart.render();
    }
  };
  const appexChartListenerInvests = () => {
    const wrapper = document.querySelector('#sm--accordion-invests-body-chart');
    if (wrapper) {
      var options = {
        series: [
          {
            name: 'Songs Name',
            data: [
              4, 3, 10, 9, 29, 19, 22, 9, 12, 7, 19, 5, 13, 9, 17, 2, 7, 5,
            ],
          },
        ],
        chart: {
          height: 350,
          type: 'line',
        },

        stroke: {
          width: 4,
        },
        xaxis: {
          type: 'datetime',
          categories: [
            '1/11/2024',
            '2/11/2024',
            '3/11/2024',
            '4/11/2024',
            '5/11/2024',
            '6/11/2024',
            '7/11/2024',
            '8/11/2024',
            '9/11/2024',
            '10/11/2024',
            '11/11/2024',
            '12/11/2024',
            '1/11/2025',
            '2/11/2025',
            '3/11/2025',
            '4/11/2025',
            '5/11/2025',
            '6/11/2025',
          ],
          tickAmount: 10,
          labels: {
            formatter: function (value, timestamp, opts) {
              return opts.dateFormatter(new Date(timestamp), 'dd MMM yyyy');
            },
          },
        },

        fill: {
          type: '',
          gradient: {
            shade: 'dark',
            shadeIntensity: 1,
            type: 'horizontal',
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100, 100, 100],
          },
        },
      };

      var chart = new ApexCharts(
        document.querySelector('#sm--accordion-invests-body-chart'),
        options
      );
      chart.render();
    }
  };

  appexChartListenerTrendingSong()
  appexChartListenerInvests()
  appexChartListener();

  // audio player

  const audio = document.getElementById("sm--audio");
  const playPauseIcon = document.getElementById("sm--audio-play-pause-icon");
  const smTotalDuration = document.getElementById("sm--audio-total-duration");
  const smCurrentDuration = document.getElementById("sm--audio-current-duration");
  const smSongImage = document.getElementById("sm--audio-song-image");
  const smSongName = document.getElementById("sm--audio-song-name");
  const smSongArtist = document.getElementById("sm--audio-artist");
  const smSongNext = document.getElementById("sm--audio-player-next-btn");
  const progress = document.getElementById("sm--audio-track-range");

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  }

  let trackIndex = 0;

  const musicList = [
    {
      img: '../assets/images/sm_song-image.png',
      name: 'Shape of You',
      artist: 'Ed Sheeran',
      music:
        "../assets/audios/Ed Sheeran - Shape of You (Official Music Video).mp3",
    },
    {
      img: '../assets/images/artist-1.png',
      name: 'Faded',
      artist: 'Alan Walker',
      music: '../assets/audios/Alan Walker - Faded.mp3',
    },
    {
      img: '../assets/images/artist-2.png',
      name: 'Baby Baby',
      artist: 'Ed Sheeran',
      music: '../assets/audios/Justin Bieber - Baby ft. Ludacris.mp3',
    },
    {
      img: '../assets/images/artist-9.png',
      name: 'Diamonds in the Sky',
      artist: "Rihana's",
      music: "../assets/audios/Rihanna - Diamonds.mp3",
    },
  ];

  if (audio && progress && smTotalDuration && smCurrentDuration && musicList) {
    function LoadMusic() {
      progress.max = audio.duration;
      progress.value = audio.currentTime;
      audio.src = musicList[trackIndex].music;
      smSongImage.src = musicList[trackIndex].img;
      smSongArtist.innerText = musicList[trackIndex].artist;
      smSongName.innerText = musicList[trackIndex].name;
    }

    
  }

  if (audio && progress && smTotalDuration && smCurrentDuration) {
    if (audio.play()) {
      LoadMusic();
      setInterval(() => {
        progress.value = audio.currentTime;
        smTotalDuration.innerText = formatTime(audio.duration);
        smCurrentDuration.innerText = formatTime(audio.currentTime);
      }, 500);
    }
  }

  if (progress && audio && playPauseIcon) {
    progress.onchange = function () {
      audio.play();
      audio.currentTime = progress.value;
      progress.value = audio.currentTime;
      playPauseIcon.classList.add('fa-circle-pause');
      playPauseIcon.classList.remove('fa-circle-play');
    };
  }

  if (playPauseIcon && audio) {
    playPauseIcon.addEventListener('click', () => {
      if (audio.paused) {
        audio.play();
        playPauseIcon.classList.add("fa-circle-pause");
        playPauseIcon.classList.remove("fa-circle-play");
      } else {
        audio.pause();
        playPauseIcon.classList.remove("fa-circle-pause");
        playPauseIcon.classList.add("fa-circle-play");
      }
    });
  }

  if (smSongNext && musicList && audio && playPauseIcon) {
    smSongNext.addEventListener('click', () => {
      if (trackIndex === musicList.length - 1) {
        trackIndex = 0;
        LoadMusic();
        audio.play();
        playPauseIcon.classList.add('fa-circle-pause');
        playPauseIcon.classList.remove('fa-circle-play');
      } else {
        trackIndex++;
        LoadMusic();
        audio.play();
        playPauseIcon.classList.add('fa-circle-pause');
        playPauseIcon.classList.remove('fa-circle-play');
      }
    });
  }

  // ======Nahid Js:Start======

  $(".na-admin-dashboard-register-graph-title-container select").niceSelect();


  //listener graph
  const listenerGraphContainer = document.querySelector(
    ".na-admin-dashboard-listener-graph-wrapper"
  );
  if (listenerGraphContainer) {
    const options = {
      series: [
        {
          name: "Total Listener",
          data: [5000, 15000, 8000, 28000, 12500, 10000, 15000, 12000, 8000],
        },
      ],
      chart: {
        type: "line",
        height: 350,
        toolbar: {
          show: false,
        },
      },
      stroke: {
        curve: "smooth",
        width: 3,
      },
      markers: {
        size: 0,
        colors: ["#0000ff"],
        strokeColors: "#ffffff",
        strokeWidth: 2,
        hover: {
          size: 7,
        },
      },
      tooltip: {
        y: {
          formatter: (val) => val.toLocaleString(), // Formats the tooltip value
        },
      },
      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
        ],
        title: {
          text: "Months",
        },
      },
      yaxis: {
        // title: {
        //   text: 'Total Listeners',
        // },
        labels: {
          formatter: (val) => val.toLocaleString(), // Formats the Y-axis labels
        },
      },
      colors: ["#024CDA"], // Line color
    };

    // Initialize and render the chart
    const adminDashboardChart = new ApexCharts(
      document.querySelector("#na-admin-dashboard-listener-graph"),
      options
    );
    adminDashboardChart.render();
  }

  //discover page:]

  const naAdminManageDiscoverArtistCardsCloseButton = document.querySelectorAll(
    '.na-admin-dashboard-manage-discover-artist-card-cross-btn'
  );
  naAdminManageDiscoverArtistCardsCloseButton?.forEach((closeBtn) => {
    closeBtn.addEventListener('click', () => {
      closeBtn.parentNode.remove();
    });
  });
  //====artist graph:
  const artistGraphContainer = document.querySelector(
    ".na-admin-dashboard-artist-graph-wrapper"
  );
  if (artistGraphContainer) {
    const options2 = {
      series: [
        {
          name: "Total Artist",
          data: [
            12000, -10000, -15000, 22000, 12500, 10000, 15000, 12000, 8000,
          ],
        },
      ],
      chart: {
        type: "line",
        height: 350,
        toolbar: {
          show: false,
        },
      },
      stroke: {
        curve: "smooth",
        width: 3,
      },
      markers: {
        size: 0,
        colors: ["#0000ff"],
        strokeColors: "#ffffff",
        strokeWidth: 2,
        hover: {
          size: 7,
        },
      },
      tooltip: {
        y: {
          formatter: (val) => val.toLocaleString(),
        },
      },
      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
        ],
        title: {
          text: "Months",
        },
      },
      yaxis: {
        // title: {
        //   text: 'Total Artists'
        // },
        labels: {
          formatter: (val) => val.toLocaleString(),
        },
      },
      colors: ["#024CDA"],
    };

    // Initialize and render the second chart
    const chart2 = new ApexCharts(
      document.querySelector("#na-admin-dashboard-artist-graph"),
      options2
    );
    chart2.render();
  }


  
  // ======Nahid Js:End=======

  //  lenis for smoothing scroll
  function initializeLenis() {
    // Initialize Lenis
    const lenis = new Lenis({
      normalizeWheel: true,
      smoothWheel: true,
    });

    // Listen for the scroll event and log the event data
    lenis.on("scroll", (e) => {});

    // Use requestAnimationFrame to continuously update the scroll
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Select all scrollable sections and stop propagation of scroll events
    const scrollableSections = document.querySelectorAll(".scrollable-section");
    scrollableSections.forEach((section) => {
      section.addEventListener("wheel", (e) => {
        e.stopPropagation(); // Prevent Lenis from handling scroll events in this section
      });
    });
  }
  // Call the function to initialize
  // initializeLenis();
});
